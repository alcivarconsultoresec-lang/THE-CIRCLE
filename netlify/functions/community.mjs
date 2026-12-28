import communityHandler from '../../api/community.js';

function makeResponse() {
  const headers = {};
  let statusCode = 200;
  let body = '';
  let isBase64Encoded = false;
  const response = {
    setHeader(name, value) { headers[name] = value; return this; },
    status(code) { statusCode = code; return this; },
    json(value) {
      headers['Content-Type'] = 'application/json; charset=utf-8';
      body = JSON.stringify(value);
      return this;
    },
    send(value) {
      if (Buffer.isBuffer(value) || value instanceof Uint8Array) {
        body = Buffer.from(value).toString('base64');
        isBase64Encoded = true;
        headers['Content-Type'] ||= 'application/octet-stream';
      } else {
        body = String(value ?? '');
      }
      return this;
    },
    end(value) {
      if (value !== undefined) this.send(value);
      return this;
    },
    result() { return { statusCode, headers, body, isBase64Encoded }; }
  };
  return response;
}

export async function handler(event) {
  try {
    const headers = Object.fromEntries(
      Object.entries(event.headers || {}).map(([key, value]) => [key.toLowerCase(), value])
    );
    let body = {};
    if (event.body) {
      const raw = event.isBase64Encoded
        ? Buffer.from(event.body, 'base64').toString('utf8')
        : event.body;
      body = headers['content-type']?.includes('application/json') ? JSON.parse(raw) : raw;
    }
    const req = {
      method: event.httpMethod || 'GET',
      headers,
      query: event.queryStringParameters || {},
      body
    };
    const res = makeResponse();
    await communityHandler(req, res);
    return res.result();
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ error: 'No se pudo procesar la solicitud.' })
    };
  }
}
