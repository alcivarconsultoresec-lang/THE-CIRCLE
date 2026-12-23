import { put } from '@vercel/blob';
import { createCipheriv, randomBytes, randomUUID } from 'node:crypto';

const fields = ['name', 'age', 'email', 'phone', 'city', 'work', 'motivation', 'contribution', 'expectation'];
const consents = ['consent_data', 'consent_contact', 'consent_truth', 'consent_rules'];
const MAX_LENGTH = 3000;

function encryptRecord(record) {
  const key = Buffer.from(process.env.THE_CIRCLE_DATA_KEY || process.env.CIRCLE_DATA_KEY || '', 'hex');
  if (key.length !== 32) throw new Error('THE_CIRCLE_DATA_KEY must be a 32-byte hex key');
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(record), 'utf8'), cipher.final()]);
  return JSON.stringify({
    version: 1,
    iv: iv.toString('hex'),
    tag: cipher.getAuthTag().toString('hex'),
    ciphertext: ciphertext.toString('hex'),
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido.' });
  try {
    const data = req.body || {};
    for (const field of fields) {
      const value = String(data[field] ?? '').trim();
      if (!value) return res.status(400).json({ error: 'Completa los nueve campos obligatorios.' });
      if (value.length > MAX_LENGTH) return res.status(400).json({ error: 'Uno de los campos supera el máximo permitido.' });
    }
    const email = String(data.email).trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Introduce un correo electrónico válido.' });
    const age = Number(data.age);
    if (!Number.isInteger(age) || age < 18 || age > 100) return res.status(400).json({ error: 'La incorporación está reservada a personas mayores de 18 años.' });
    if (consents.some((key) => data[key] !== true)) return res.status(400).json({ error: 'Debes aceptar los cuatro consentimientos para enviar la solicitud.' });

    const id = randomUUID();
    const record = {
      id,
      createdAt: new Date().toISOString(),
      status: 'received',
      ...Object.fromEntries(fields.map((field) => [field, field === 'age' ? age : String(data[field]).trim()])),
      consents: { data: true, contact: true, truth: true, rules: true },
    };
    await put(`applications/${id}.json`, encryptRecord(record), {
      access: 'private',
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return res.status(201).json({ ok: true, reference: id.slice(0, 8).toUpperCase() });
  } catch (error) {
    console.error('Admission submission failed:', error instanceof Error ? error.message : 'unknown error');
    return res.status(500).json({ error: 'No fue posible guardar tu solicitud. Inténtalo nuevamente.' });
  }
}
