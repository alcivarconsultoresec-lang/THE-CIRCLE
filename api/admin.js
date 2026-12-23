import { del, list, put } from '@vercel/blob';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

const STATUSES = new Set(['received', 'reviewing', 'contacted', 'approved', 'rejected']);

function decryptRecord(value) {
  const parsed = JSON.parse(value);
  if (!parsed || typeof parsed !== 'object') return parsed;
  const key = Buffer.from(process.env.THE_CIRCLE_DATA_KEY || process.env.CIRCLE_DATA_KEY || '', 'hex');
  if (key.length !== 32) throw new Error('THE_CIRCLE_DATA_KEY or CIRCLE_DATA_KEY is not configured correctly');
  if (parsed.version === 1 && parsed.ciphertext) {
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(parsed.iv, 'hex'));
    decipher.setAuthTag(Buffer.from(parsed.tag, 'hex'));
    const plaintext = Buffer.concat([decipher.update(Buffer.from(parsed.ciphertext, 'hex')), decipher.final()]);
    return JSON.parse(plaintext.toString('utf8'));
  }
  if (parsed.iv && parsed.tag && parsed.data) {
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(parsed.iv, 'base64'));
    decipher.setAuthTag(Buffer.from(parsed.tag, 'base64'));
    const plaintext = Buffer.concat([decipher.update(Buffer.from(parsed.data, 'base64')), decipher.final()]);
    return JSON.parse(plaintext.toString('utf8'));
  }
  return parsed;
}

async function readBlob(blob) {
  const response = await fetch(blob.url, {
    headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Unable to read a private application record');
  return decryptRecord(await response.text());
}

function encryptRecord(record) {
  const key = Buffer.from(process.env.THE_CIRCLE_DATA_KEY || process.env.CIRCLE_DATA_KEY || '', 'hex');
  if (key.length !== 32) throw new Error('THE_CIRCLE_DATA_KEY or CIRCLE_DATA_KEY is not configured correctly');
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(record), 'utf8'), cipher.final()]);
  return JSON.stringify({ version: 1, iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), ciphertext: ciphertext.toString('hex') });
}

function authorized(req) {
  const expected = process.env.THE_CIRCLE_ADMIN_KEY || process.env.CIRCLE_ADMIN_KEY;
  const supplied = req.headers['x-admin-key'];
  return Boolean(expected && supplied && supplied === expected);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!authorized(req)) return res.status(401).json({ error: 'No autorizado.' });

  try {
    if (req.method === 'GET') {
      const result = await list({ prefix: 'applications/', limit: 1000 });
      const settled = await Promise.allSettled(result.blobs.map(readBlob));
      const applications = settled.filter((item) => item.status === 'fulfilled').map((item) => item.value);
      const unreadableCount = settled.filter((item) => item.status === 'rejected').length;
      applications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.status(200).json({ count: applications.length, total: result.blobs.length, unreadableCount, applications });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      if (!id || !STATUSES.has(status)) return res.status(400).json({ error: 'Solicitud o estado no válido.' });
      const result = await list({ prefix: `applications/${id}.json`, limit: 1 });
      const blob = result.blobs.find((item) => item.pathname === `applications/${id}.json`);
      if (!blob) return res.status(404).json({ error: 'Solicitud no encontrada.' });
      const record = await readBlob(blob);
      record.status = status;
      record.updatedAt = new Date().toISOString();
      await put(blob.pathname, encryptRecord(record), {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
      });
      return res.status(200).json({ ok: true, id, status });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: 'Identificador no válido.' });
      const result = await list({ prefix: `applications/${id}.json`, limit: 1 });
      const blob = result.blobs.find((item) => item.pathname === `applications/${id}.json`);
      if (!blob) return res.status(404).json({ error: 'Solicitud no encontrada.' });
      await del(blob.url);
      return res.status(200).json({ ok: true, id, deleted: true });
    }

    return res.status(405).json({ error: 'Método no permitido.' });
  } catch (error) {
    console.error('Admission admin operation failed:', error instanceof Error ? error.message : 'unknown error');
    return res.status(500).json({ error: 'No se pudo completar la operación administrativa.' });
  }
}
