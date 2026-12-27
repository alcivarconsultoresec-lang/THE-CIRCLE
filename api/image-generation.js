import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { get, put } from './_community-storage.js';
import { readMedia, storeMedia } from './_media-storage.js';

const MAX_PROMPT = 1800;
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;
const JOB_PREFIX = 'community/generated-jobs/';

function admin(req) {
  const candidates = [
    [process.env.THE_CIRCLE_ADMIN_KEY, req.headers['x-admin-key']],
    [process.env.THE_CIRCLE_OWNER_LINK_KEY, req.headers['x-owner-link']]
  ];
  return candidates.some(([expected, supplied]) => {
    if (!expected || !supplied) return false;
    const a = Buffer.from(String(expected));
    const b = Buffer.from(String(supplied));
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

function dataKey() {
  const value = Buffer.from(process.env.THE_CIRCLE_DATA_KEY || '', 'hex');
  if (value.length !== 32) throw new Error('THE_CIRCLE_DATA_KEY must be a 32-byte hex key');
  return value;
}

function seal(value) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', dataKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return JSON.stringify({ v: 1, iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), data: encrypted.toString('hex') });
}

function unseal(value) {
  const item = JSON.parse(value);
  const decipher = createDecipheriv('aes-256-gcm', dataKey(), Buffer.from(item.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(item.tag, 'hex'));
  return JSON.parse(Buffer.concat([decipher.update(Buffer.from(item.data, 'hex')), decipher.final()]).toString('utf8'));
}

async function readJob(id) {
  const stored = await get(JOB_PREFIX + id + '.json');
  if (!stored || stored.statusCode !== 200) return null;
  return unseal(await new Response(stored.stream).text());
}

async function writeJob(job) {
  await put(JOB_PREFIX + job.id + '.json', seal(job), { allowOverwrite: true });
}

function applyMapping(workflow, mapping, value, label) {
  const pair = Array.isArray(mapping?.[0]) ? mapping[0] : mapping;
  if (!Array.isArray(pair) || pair.length !== 2) throw new Error('Workflow pack: mapping ' + label + ' inválido.');
  const [nodeId, field] = pair.map(String);
  const node = workflow[nodeId];
  if (!node || !node.inputs || !(field in node.inputs)) throw new Error('Workflow pack: no existe el nodo/campo de ' + label + '.');
  node.inputs[field] = value;
}

function buildWorkflow(pack, prompt, width, height) {
  if (!pack || pack.format !== 'pack/1' || pack.engine !== 'comfyui' || !pack.workflow || typeof pack.workflow !== 'object') {
    throw new Error('Carga un workflow pack/1 compatible con ComfyUI.');
  }
  const workflow = structuredClone(pack.workflow);
  for (const node of Object.values(workflow)) {
    if (!node || typeof node.class_type !== 'string' || !node.inputs || typeof node.inputs !== 'object') {
      throw new Error('El workflow contiene nodos inválidos.');
    }
  }
  applyMapping(workflow, pack.prompt, prompt, 'prompt');
  applyMapping(workflow, pack.width, width, 'width');
  applyMapping(workflow, pack.height, height, 'height');
  applyMapping(workflow, pack.seed, randomBytes(4).readUInt32BE(0), 'seed');
  return workflow;
}

function safePrompt(value) {
  const prompt = String(value || '').trim();
  if (prompt.length < 12 || prompt.length > MAX_PROMPT) throw new Error('El prompt debe tener entre 12 y 1.800 caracteres.');
  const prohibited = /\b(minor|underage|child|children|teen|schoolgirl|schoolboy|loli|shota|menor(?:es)?|niñ[oa]s?|adolescentes?|colegial[oa]s?)\b/i;
  if (prohibited.test(prompt)) throw new Error('No se admiten prompts que sexualicen a menores o personas de edad ambigua.');
  const identityRisk = /\b(deepfake|ex pareja|exnovi[oa]|persona real|celebridad|famos[oa]|real person|public figure)\b/i;
  if (identityRisk.test(prompt)) throw new Error('No se admiten representaciones sexuales de personas reales identificables.');
  return prompt + '. All depicted people are fictional consenting adults aged 25 or older. No minors, no real-person likeness.';
}

function dimensions(body) {
  const width = Number(body.width);
  const height = Number(body.height);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 512 || height < 512 || width > 1536 || height > 1536 || width % 16 || height % 16 || width * height > 2_100_000) {
    throw new Error('Resolución no válida. Usa dimensiones múltiplos de 16 y hasta 2,1 megapíxeles.');
  }
  return { width, height };
}

function runpodConfig() {
  const endpoint = String(process.env.RUNPOD_ENDPOINT_ID || '').trim();
  const key = String(process.env.RUNPOD_API_KEY || '').trim();
  if (!endpoint || !key) throw new Error('El motor no está conectado. Faltan RUNPOD_ENDPOINT_ID y RUNPOD_API_KEY en el servidor.');
  if (!/^[A-Za-z0-9_-]{4,100}$/.test(endpoint)) throw new Error('RUNPOD_ENDPOINT_ID no tiene un formato válido.');
  return { endpoint, key };
}

async function runpodFetch(url, key, init = {}) {
  const response = await fetch(url, {
    ...init,
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', ...(init.headers || {}) },
    signal: AbortSignal.timeout(15000),
    cache: 'no-store'
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error('El motor de imágenes respondió con estado ' + response.status + '.');
  return payload;
}

function json(res, status, payload) {
  return res.status(status).json(payload);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('Vary', 'Origin');
  if (!admin(req)) return json(res, 401, { error: 'Acceso restringido al equipo administrador.' });

  try {
    const { endpoint, key } = runpodConfig();
    if (req.method === 'POST' && req.query?.action === 'start') {
      const prompt = safePrompt(req.body?.prompt);
      const { width, height } = dimensions(req.body || {});
      const workflow = buildWorkflow(req.body?.pack, prompt, width, height);
      const result = await runpodFetch('https://api.runpod.ai/v2/' + endpoint + '/run', key, {
        method: 'POST',
        body: JSON.stringify({ input: { workflow } })
      });
      const id = String(result.id || '');
      if (!/^[A-Za-z0-9_-]{4,100}$/.test(id)) throw new Error('El motor no devolvió un identificador de trabajo válido.');
      const job = { id, status: result.status || 'IN_QUEUE', prompt: prompt.slice(0, MAX_PROMPT + 180), createdAt: new Date().toISOString(), mediaId: null };
      await writeJob(job);
      return json(res, 202, { id, status: job.status });
    }

    if (req.method === 'GET' && req.query?.action === 'status') {
      const id = String(req.query?.id || '');
      if (!/^[A-Za-z0-9_-]{4,100}$/.test(id)) return json(res, 400, { error: 'Identificador de trabajo no válido.' });
      const job = await readJob(id);
      if (!job) return json(res, 404, { error: 'No encontramos este trabajo.' });

      if (job.mediaId) {
        const saved = await readMedia('community/media/' + job.mediaId);
        if (!saved) return json(res, 410, { error: 'La imagen generada ya no está disponible.' });
        return json(res, 200, { id, status: 'COMPLETED', mediaId: job.mediaId, mime: saved.contentType, image: saved.bytes.toString('base64') });
      }

      const status = await runpodFetch('https://api.runpod.ai/v2/' + endpoint + '/status/' + id, key, { method: 'GET', headers: {} });
      job.status = String(status.status || 'IN_PROGRESS');
      if (job.status === 'FAILED' || job.status === 'CANCELLED') {
        job.error = String(status.error || 'El trabajo no pudo completarse.').slice(0, 300);
        await writeJob(job);
        return json(res, 200, { id, status: job.status, error: job.error });
      }
      if (job.status !== 'COMPLETED') {
        await writeJob(job);
        return json(res, 200, { id, status: job.status });
      }

      const image = status.output?.images?.find(item => item.type === 'base64' && typeof item.data === 'string');
      if (!image) throw new Error('El motor terminó, pero no devolvió una imagen base64 compatible.');
      const bytes = Buffer.from(image.data, 'base64');
      if (!bytes.length || bytes.length > MAX_IMAGE_BYTES) throw new Error('La imagen supera el límite de 6 MB o está vacía.');
      const mediaId = randomUUID();
      await storeMedia('community/media/' + mediaId, bytes, 'image/png', false);
      job.mediaId = mediaId;
      job.status = 'COMPLETED';
      job.completedAt = new Date().toISOString();
      await writeJob(job);
      return json(res, 200, { id, status: 'COMPLETED', mediaId, mime: 'image/png', image: bytes.toString('base64') });
    }

    return json(res, 405, { error: 'Método o acción no admitidos.' });
  } catch (error) {
    return json(res, 400, { error: error instanceof Error ? error.message : 'No se pudo completar la generación.' });
  }
}
