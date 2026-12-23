import { del, list, put } from '@vercel/blob';
import { createCipheriv, createDecipheriv, randomBytes, randomUUID, createHash, timingSafeEqual } from 'node:crypto';

const STATUSES = new Set(['received', 'reviewing', 'contacted', 'approved', 'rejected']);

function dataKey() {
  const key = Buffer.from(process.env.THE_CIRCLE_DATA_KEY || process.env.CIRCLE_DATA_KEY || '', 'hex');
  if (key.length !== 32) throw new Error('THE_CIRCLE_DATA_KEY must be a 32-byte hex key');
  return key;
}
function decryptRecord(value) {
  const parsed = JSON.parse(value);
  if (!parsed || typeof parsed !== 'object') return parsed;
  const key = dataKey();
  if (parsed.version === 1 && parsed.ciphertext) {
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(parsed.iv, 'hex'));
    decipher.setAuthTag(Buffer.from(parsed.tag, 'hex'));
    return JSON.parse(Buffer.concat([decipher.update(Buffer.from(parsed.ciphertext, 'hex')), decipher.final()]).toString('utf8'));
  }
  if (parsed.iv && parsed.tag && parsed.data) {
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(parsed.iv, 'hex'));
    decipher.setAuthTag(Buffer.from(parsed.tag, 'hex'));
    return JSON.parse(Buffer.concat([decipher.update(Buffer.from(parsed.data, 'hex')), decipher.final()]).toString('utf8'));
  }
  return parsed;
}
function encryptRecord(record) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', dataKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(record), 'utf8'), cipher.final()]);
  return JSON.stringify({ version: 1, iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), ciphertext: ciphertext.toString('hex') });
}
function encryptCommunityRecord(record) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', dataKey(), iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(record), 'utf8'), cipher.final()]);
  return JSON.stringify({ v: 1, iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), data: data.toString('hex') });
}
async function readBlob(blob) {
  const response = await fetch(blob.url, { headers: { Authorization: 'Bearer ' + process.env.BLOB_READ_WRITE_TOKEN }, cache: 'no-store' });
  if (!response.ok) throw new Error('Unable to read a private application record');
  return decryptRecord(await response.text());
}
function authorized(req) {
  const ownerExpected = process.env.THE_CIRCLE_OWNER_LINK_KEY || '';
  const ownerSupplied = String(req.headers['x-owner-link'] || '');
  const ownerA = Buffer.from(ownerExpected), ownerB = Buffer.from(ownerSupplied);
  if (ownerExpected && ownerSupplied && ownerA.length === ownerB.length && timingSafeEqual(ownerA, ownerB)) return true;
  const expected = process.env.THE_CIRCLE_ADMIN_KEY || process.env.CIRCLE_ADMIN_KEY || '';
  const supplied = String(req.headers['x-admin-key'] || '');
  const a = Buffer.from(expected), b = Buffer.from(supplied);
  return Boolean(expected && supplied && a.length === b.length && a.length > 0 && timingSafeEqual(a, b));
}
async function findApplication(id) {
  const path = 'applications/' + id + '.json';
  const result = await list({ prefix: path, limit: 1 });
  const blob = result.blobs.find(item => item.pathname === path);
  return blob ? { blob, record: await readBlob(blob) } : null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');
  if (!authorized(req)) return res.status(401).json({ error: 'No autorizado.' });

  try {
    if (req.method === 'GET') {
      const result = await list({ prefix: 'applications/', limit: 1000 });
      const settled = await Promise.allSettled(result.blobs.map(readBlob));
      const applications = settled.filter(item => item.status === 'fulfilled').map(item => item.value);
      const unreadableCount = settled.filter(item => item.status === 'rejected').length;
      applications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.status(200).json({ count: applications.length, total: result.blobs.length, unreadableCount, applications });
    }

    if (req.method === 'POST' && req.body?.action === 'approve') {
      const id = String(req.body.id || '');
      if (!/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: 'Solicitud no válida.' });
      const found = await findApplication(id);
      if (!found) return res.status(404).json({ error: 'Solicitud no encontrada.' });
      if (found.record.status === 'rejected') return res.status(409).json({ error: 'No se puede invitar una solicitud rechazada.' });
      if (found.record.invitationIssuedAt) return res.status(409).json({ error: 'Esta solicitud ya tiene una invitación emitida.' });

      const token = randomBytes(24).toString('base64url');
      const hash = createHash('sha256').update(token).digest('hex');
      const invite = { hash, applicationId: id, createdAt: new Date().toISOString(), expiresAt: Date.now() + 14 * 24 * 60 * 60 * 1000, usedAt: null };
      await put('community/invites/' + hash + '.json', encryptCommunityRecord(invite), {
        access: 'private', addRandomSuffix: false, contentType: 'application/json'
      });

      found.record.status = 'approved';
      found.record.invitationIssuedAt = new Date().toISOString();
      found.record.updatedAt = new Date().toISOString();
      await put(found.blob.pathname, encryptRecord(found.record), {
        access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json'
      });
      return res.status(201).json({ ok: true, status: 'approved', token, expiresInDays: 14 });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      if (!id || !STATUSES.has(status) || status === 'approved') return res.status(400).json({ error: 'Para aprobar una solicitud debes generar su invitación desde la acción de aprobación.' });
      const found = await findApplication(id);
      if (!found) return res.status(404).json({ error: 'Solicitud no encontrada.' });
      found.record.status = status;
      found.record.updatedAt = new Date().toISOString();
      await put(found.blob.pathname, encryptRecord(found.record), {
        access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json'
      });
      return res.status(200).json({ ok: true, id, status });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: 'Identificador no válido.' });
      const found = await findApplication(id);
      if (!found) return res.status(404).json({ error: 'Solicitud no encontrada.' });
      await del(found.blob.url);
      return res.status(200).json({ ok: true, id, deleted: true });
    }

    return res.status(405).json({ error: 'Método no permitido.' });
  } catch (error) {
    console.error('Admission admin operation failed:', error instanceof Error ? error.message : 'unknown error');
    return res.status(500).json({ error: 'No se pudo completar la operación administrativa.' });
  }
}
