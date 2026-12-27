import { createHash, createHmac } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { del as blobDelete, list as blobList } from '@vercel/blob';

const names = ['THE_CIRCLE_S3_ENDPOINT', 'THE_CIRCLE_S3_BUCKET', 'THE_CIRCLE_S3_REGION', 'THE_CIRCLE_S3_ACCESS_KEY_ID', 'THE_CIRCLE_S3_SECRET_ACCESS_KEY'];
const MAX_MEDIA_STORAGE_BYTES = 512 * 1024 * 1024;

let sqlClient;
function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!sqlClient) sqlClient = neon(process.env.DATABASE_URL);
  return sqlClient;
}
function config() {
  const supplied = names.some(name => Boolean(process.env[name]));
  if (!supplied) return null;
  const missing = names.filter(name => !process.env[name]);
  if (missing.length) throw new Error('Incomplete S3 media storage configuration: ' + missing.join(', '));
  const endpoint = new URL(process.env.THE_CIRCLE_S3_ENDPOINT);
  if (endpoint.protocol !== 'https:') throw new Error('S3 media endpoint must use HTTPS');
  return {
    endpoint,
    bucket: process.env.THE_CIRCLE_S3_BUCKET,
    region: process.env.THE_CIRCLE_S3_REGION,
    accessKey: process.env.THE_CIRCLE_S3_ACCESS_KEY_ID,
    secretKey: process.env.THE_CIRCLE_S3_SECRET_ACCESS_KEY
  };
}
const hash = value => createHash('sha256').update(value).digest('hex');
const hmac = (key, value, encoding) => createHmac('sha256', key).update(value).digest(encoding);
const awsEncode = value => encodeURIComponent(value).replace(/[!'()*]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase());
const dateParts = date => date.toISOString().replace(/[:-]|\.\d{3}/g, '');

async function s3Request(method, key, body, contentType) {
  const cfg = config();
  if (!cfg) return null;
  const now = new Date();
  const amzDate = dateParts(now);
  const day = amzDate.slice(0, 8);
  const objectPath = '/' + cfg.bucket + '/' + key.split('/').map(awsEncode).join('/');
  const canonicalUri = cfg.endpoint.pathname.replace(/\/$/, '') + objectPath;
  const url = new URL(cfg.endpoint.origin + canonicalUri);
  const payloadHash = hash(body || Buffer.alloc(0));
  const headers = { host: url.host, 'x-amz-content-sha256': payloadHash, 'x-amz-date': amzDate };
  if (contentType) headers['content-type'] = contentType;
  const signedHeaders = Object.keys(headers).sort().join(';');
  const canonicalHeaders = Object.keys(headers).sort().map(name => name + ':' + String(headers[name]).trim() + '\n').join('');
  const canonicalRequest = [method, canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
  const scope = day + '/' + cfg.region + '/s3/aws4_request';
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, hash(canonicalRequest)].join('\n');
  const kDate = hmac('AWS4' + cfg.secretKey, day);
  const kRegion = hmac(kDate, cfg.region);
  const kService = hmac(kRegion, 's3');
  const kSigning = hmac(kService, 'aws4_request');
  const signature = hmac(kSigning, stringToSign, 'hex');
  headers.authorization = 'AWS4-HMAC-SHA256 Credential=' + cfg.accessKey + '/' + scope + ', SignedHeaders=' + signedHeaders + ', Signature=' + signature;
  return fetch(url, { method, headers, ...(body ? { body } : {}), cache: 'no-store' });
}

async function neonMedia(key) {
  const rows = await db()`SELECT payload, content_type FROM public.community_media WHERE pathname = ${key} LIMIT 1`;
  if (!rows.length) return null;
  return { bytes: Buffer.from(rows[0].payload, 'base64'), contentType: rows[0].content_type };
}

async function legacyMedia(key) {
  try {
    const found = await blobList({ prefix: key, limit: 1 });
    const blob = found.blobs.find(item => item.pathname === key);
    if (!blob) return null;
    const response = await fetch(blob.url, { headers: { Authorization: 'Bearer ' + process.env.BLOB_READ_WRITE_TOKEN }, cache: 'no-store' });
    if (!response.ok) return null;
    return { bytes: Buffer.from(await response.arrayBuffer()), contentType: response.headers.get('content-type') || 'application/octet-stream' };
  } catch {
    // Blob is a legacy read-only fallback; new media never depends on it.
    return null;
  }
}

export async function storeMedia(key, bytes, contentType, allowOverwrite = false) {
  if (config()) {
    if (!allowOverwrite) {
      const existing = await s3Request('HEAD', key);
      if (existing?.ok) throw new Error('Media object already exists');
      if (existing && existing.status !== 404) throw new Error('S3 media existence check failed: ' + existing.status);
    }
    const response = await s3Request('PUT', key, bytes, contentType);
    if (!response?.ok) throw new Error('S3 media upload failed: ' + (response?.status || 'unavailable'));
    return { pathname: key, url: key };
  }

  const payload = Buffer.from(bytes).toString('base64');
  const rows = allowOverwrite
    ? await db()`INSERT INTO public.community_media (pathname, payload, content_type, size_bytes, updated_at)
        SELECT ${key}, ${payload}, ${contentType}, ${bytes.length}, now()
        WHERE (SELECT COALESCE(SUM(octet_length(payload)), 0) FROM public.community_media WHERE pathname <> ${key}) + octet_length(${payload}::text) <= ${MAX_MEDIA_STORAGE_BYTES}
        ON CONFLICT (pathname) DO UPDATE SET payload = EXCLUDED.payload, content_type = EXCLUDED.content_type, size_bytes = EXCLUDED.size_bytes, updated_at = now()
        RETURNING pathname`
    : await db()`INSERT INTO public.community_media (pathname, payload, content_type, size_bytes)
        SELECT ${key}, ${payload}, ${contentType}, ${bytes.length}
        WHERE (SELECT COALESCE(SUM(octet_length(payload)), 0) FROM public.community_media) + octet_length(${payload}::text) <= ${MAX_MEDIA_STORAGE_BYTES}
        ON CONFLICT (pathname) DO NOTHING
        RETURNING pathname`;
  if (!rows.length) throw new Error('El almacenamiento de imágenes alcanzó su límite disponible o el archivo ya existe. No se guardó la imagen.');
  return { pathname: key, url: key };
}

export async function readMedia(key) {
  if (config()) {
    const response = await s3Request('GET', key);
    if (response?.ok) return { bytes: Buffer.from(await response.arrayBuffer()), contentType: response.headers.get('content-type') || 'application/octet-stream' };
    if (response && response.status !== 404) throw new Error('S3 media read failed: ' + response.status);
  }
  const stored = await neonMedia(key);
  if (stored) return stored;
  return legacyMedia(key);
}

export async function deleteMedia(key) {
  await db()`DELETE FROM public.community_media WHERE pathname = ${key}`;
  if (config()) {
    const response = await s3Request('DELETE', key);
    if (response && !response.ok && response.status !== 404) throw new Error('S3 media deletion failed: ' + response.status);
  }
  try {
    const found = await blobList({ prefix: key, limit: 1 });
    const legacy = found.blobs.find(item => item.pathname === key);
    if (legacy) await blobDelete(legacy.url);
  } catch {
    // A suspended legacy Blob store must not block deletion of Neon media.
  }
}
