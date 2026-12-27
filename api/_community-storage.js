import { neon } from '@neondatabase/serverless';

const TABLE = 'public.community_records';
let client;

function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!client) client = neon(process.env.DATABASE_URL);
  return client;
}

export async function list({ prefix = '', limit = 1000, cursor } = {}) {
  const safeLimit = Math.max(1, Math.min(Number(limit) || 1000, 1000));
  const rows = cursor
    ? await db()`SELECT pathname FROM ${sqlTable()} WHERE left(pathname, length(${prefix})) = ${prefix} AND pathname > ${cursor} ORDER BY pathname LIMIT ${safeLimit}`
    : await db()`SELECT pathname FROM ${sqlTable()} WHERE left(pathname, length(${prefix})) = ${prefix} ORDER BY pathname LIMIT ${safeLimit}`;
  const blobs = rows.map(row => ({ pathname: row.pathname, url: row.pathname }));
  return {
    blobs,
    cursor: blobs.length === safeLimit ? blobs[blobs.length - 1].pathname : undefined
  };
}

function sqlTable() {
  // Fixed identifier, never derived from request input.
  return db().query ? TABLE : TABLE;
}

export async function get(pathname) {
  const rows = await db()`SELECT payload FROM public.community_records WHERE pathname = ${pathname} LIMIT 1`;
  if (!rows.length) return null;
  const bytes = new TextEncoder().encode(rows[0].payload);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    }
  });
  return { statusCode: 200, stream };
}

export async function put(pathname, payload, options = {}) {
  const allowOverwrite = options.allowOverwrite !== false;
  const rows = allowOverwrite
    ? await db()`INSERT INTO public.community_records (pathname, payload, updated_at) VALUES (${pathname}, ${payload}, now()) ON CONFLICT (pathname) DO UPDATE SET payload = EXCLUDED.payload, updated_at = now() RETURNING pathname`
    : await db()`INSERT INTO public.community_records (pathname, payload) VALUES (${pathname}, ${payload}) ON CONFLICT (pathname) DO NOTHING RETURNING pathname`;
  if (!rows.length) throw new Error('Community record already exists');
  return { pathname, url: pathname };
}

export async function del(pathnameOrUrl) {
  await db()`DELETE FROM public.community_records WHERE pathname = ${pathnameOrUrl}`;
  return { pathname: pathnameOrUrl };
}
