import { createHash, createHmac } from 'node:crypto';
import { del as blobDelete, list as blobList, put as blobPut } from '@vercel/blob';

const names = ['THE_CIRCLE_S3_ENDPOINT', 'THE_CIRCLE_S3_BUCKET', 'THE_CIRCLE_S3_REGION', 'THE_CIRCLE_S3_ACCESS_KEY_ID', 'THE_CIRCLE_S3_SECRET_ACCESS_KEY'];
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
  const headers = {
    host: url.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate
  };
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

async function legacyMedia(key) {
  const found = await blobList({ prefix: key, limit: 1 });
  const blob = found.blobs.find(item => item.pathname === key);
  if (!blob) return null;
  const response = await fetch(blob.url, { headers: { Authorization: 'Bearer ' + process.env.BLOB_READ_WRITE_TOKEN }, cache: 'no-store' });
  if (!response.ok) throw new Error('Legacy private media read failed');
  return { bytes: Buffer.from(await response.arrayBuffer()), contentType: response.headers.get('content-type') || 'application/octet-stream' };
}

export async function storeMedia(key, bytes, contentType, allowOverwrite = false) {
  if (!config()) return blobPut(key, bytes, { access: 'private', addRandomSuffix: false, allowOverwrite, contentType });
  if (!allowOverwrite) {
    const existing = await s3Request('HEAD', key);
    if (existing?.ok) throw new Error('Media object already exists');
    if (existing && existing.status !== 404) throw new Error('S3 media existence check failed: ' + existing.status);
  }
  const response = await s3Request('PUT', key, bytes, contentType);
  if (!response?.ok) throw new Error('S3 media upload failed: ' + (response?.status || 'unavailable'));
  return { pathname: key };
}

export async function readMedia(key) {
  if (config()) {
    const response = await s3Request('GET', key);
    if (response?.ok) return { bytes: Buffer.from(await response.arrayBuffer()), contentType: response.headers.get('content-type') || 'application/octet-stream' };
    if (response && response.status !== 404) throw new Error('S3 media read failed: ' + response.status);
  }
  return legacyMedia(key);
}

export async function deleteMedia(key) {
  if (config()) {
    const response = await s3Request('DELETE', key);
    if (response && !response.ok && response.status !== 404) throw new Error('S3 media deletion failed: ' + response.status);
  }
  const found = await blobList({ prefix: key, limit: 1 });
  const legacy = found.blobs.find(item => item.pathname === key);
  if (legacy) await blobDelete(legacy.url);
}
