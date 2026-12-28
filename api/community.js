import { del, get, list, put } from './_community-storage.js';
import { deleteMedia, readMedia, storeMedia } from './_media-storage.js';
import { createCipheriv, createDecipheriv, createHmac, createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';

const COOKIE = 'circle_session';
const MAX_POST = 2400;
const MAX_MEMBERS = 500;
const CATEGORIES = new Set(['deseo', 'fantasias', 'exploracion', 'fetichismos', 'bdsm', 'swinging', 'nudismo', 'experiencias', 'preguntas', 'conversacion', 'cultura']);

function key(name) {
  const value = Buffer.from(process.env[name] || '', 'hex');
  if (value.length !== 32) throw new Error(name + ' must be a 32-byte hex key');
  return value;
}
function encrypt(value) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key('THE_CIRCLE_DATA_KEY'), iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return JSON.stringify({ v: 1, iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), data: data.toString('hex') });
}
function decrypt(value) {
  const item = JSON.parse(value);
  const decipher = createDecipheriv('aes-256-gcm', key('THE_CIRCLE_DATA_KEY'), Buffer.from(item.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(item.tag, 'hex'));
  return JSON.parse(Buffer.concat([decipher.update(Buffer.from(item.data, 'hex')), decipher.final()]).toString('utf8'));
}
async function readBlob(blob) {
  const stored = await get(blob.pathname, { access: 'private', token: process.env.BLOB_READ_WRITE_TOKEN, useCache: false });
  if (!stored || stored.statusCode !== 200) throw new Error('Private storage read failed');
  return decrypt(await new Response(stored.stream).text());
}
async function listAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, limit: 1000, ...(cursor ? { cursor } : {}) });
    blobs.push(...page.blobs);
    cursor = page.cursor || undefined;
  } while (cursor);
  return blobs;
}
async function readPath(path) {
  const found = await list({ prefix: path, limit: 1 });
  const blob = found.blobs.find((item) => item.pathname === path);
  return blob ? { blob, value: await readBlob(blob) } : null;
}
async function write(path, value) {
  return put(path, encrypt(value), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
}
async function writeOnce(path, value) {
  return put(path, encrypt(value), { access: 'private', addRandomSuffix: false, allowOverwrite: false, contentType: 'application/json' });
}
async function purgeExpiredStories() {
  const found = await list({ prefix: 'community/stories/', limit: 500 });
  const records = await Promise.all(found.blobs.map(async blob => {
    try { return { blob, value: await readBlob(blob) }; }
    catch { return null; }
  }));
  // Never infer expiry from missing metadata: preserve incomplete records for safe review.
  const expired = records.filter(item => item && Number.isFinite(item.value.expiresAt) && item.value.expiresAt <= Date.now());
  for (const item of expired) {
    await del(item.blob.url).catch(() => {});
    if (item.value.mediaId) await deleteMedia('community/media/' + item.value.mediaId).catch(() => {});
  }
  return expired.length;
}
function normalizedEmail(value) {
  return cleanText(value, 254).toLowerCase();
}
function emailIndexPath(email) {
  return 'community/email/' + createHash('sha256').update(email).digest('hex') + '.json';
}
function passwordHash(password, salt) {
  return scryptSync(password, Buffer.from(salt, 'hex'), 64).toString('hex');
}
function cookie(req) {
  const raw = req.headers.cookie || '';
  const part = raw.split(';').map(x => x.trim()).find(x => x.startsWith(COOKIE + '='));
  return part ? decodeURIComponent(part.slice(COOKIE.length + 1)) : '';
}
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = createHmac('sha256', key('THE_CIRCLE_SESSION_SECRET')).update(body).digest('base64url');
  return body + '.' + sig;
}
function session(req) {
  const token = cookie(req);
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;
  const expected = createHmac('sha256', key('THE_CIRCLE_SESSION_SECRET')).update(body).digest();
  let actual;
  try { actual = Buffer.from(signature, 'base64url'); } catch { return null; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return payload.exp > Date.now() ? payload : null;
  } catch { return null; }
}
function setSession(res, memberId) {
  const value = sign({ sub: memberId, exp: Date.now() + 1000 * 60 * 60 * 24 * 30 });
  res.setHeader('Set-Cookie', COOKIE + '=' + encodeURIComponent(value) + '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000');
}
function clearSession(res) {
  res.setHeader('Set-Cookie', COOKIE + '=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0');
}
function admin(req) {
  const ownerExpected = process.env.THE_CIRCLE_OWNER_LINK_KEY || '';
  const ownerSupplied = req.headers['x-owner-link'] || '';
  if (ownerExpected && ownerSupplied) {
    const a = Buffer.from(String(ownerExpected)), b = Buffer.from(String(ownerSupplied));
    if (a.length === b.length && timingSafeEqual(a, b)) return true;
  }
  const expected = process.env.THE_CIRCLE_ADMIN_KEY || '';
  const supplied = req.headers['x-admin-key'] || '';
  if (!expected || !supplied) return false;
  const a = Buffer.from(String(expected)), b = Buffer.from(String(supplied));
  return a.length === b.length && timingSafeEqual(a, b);
}
function cleanText(value, max) {
  return String(value || '').trim().slice(0, max);
}
async function memberFor(req) {
  const auth = session(req);
  if (!auth) return null;
  const record = await readPath('community/members/' + auth.sub + '.json');
  return record && record.value.status === 'active' ? record.value : null;
}
function json(res, status, data) {
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('Vary', 'Cookie');
  const action = String(req.query?.action || '');
  try {
    if (action === 'reports' && req.method === 'GET') {
      if (!admin(req)) return json(res, 401, { error: 'No autorizado.' });
      const found = await list({ prefix: 'community/reports/', limit: 200 });
      const reports = await Promise.all(found.blobs.map(async blob => {
        const report = await readBlob(blob);
        let targetPath = '';
        if (report.type === 'post') targetPath = 'community/posts/' + report.targetId + '.json';
        else if (report.type === 'comment') targetPath = 'community/comments/' + report.parentId + '/' + report.targetId + '.json';
        else if (report.type === 'story') targetPath = 'community/stories/' + report.targetId + '.json';
        else if (report.type === 'profile') targetPath = 'community/members/' + report.targetId + '.json';
        else if (report.type === 'message') targetPath = 'community/messages/' + report.targetId + '.json';
        const target = targetPath ? await readPath(targetPath) : null;
        const preview = report.type === 'profile' ? (target ? 'Perfil de ' + target.value.alias : '') :
          report.type === 'message' ? (target ? cleanText(target.value.body, 420) : '') :
          target ? cleanText(target.value.body, 420) : '';
        return { ...report, targetPreview: preview || '[Contenido no disponible]' };
      }));
      reports.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
      return json(res, 200, { reports });
    }

    if (action === 'admin-members' && req.method === 'GET') {
      if (!admin(req)) return json(res, 401, { error: 'No autorizado.' });
      const found = await list({ prefix: 'community/members/', limit: 500 });
      const members = await Promise.all(found.blobs.map(readBlob));
      return json(res, 200, { members: members.map(item => ({
        id: item.id, alias: item.alias, city: item.city || '', status: item.status,
        createdAt: item.createdAt, updatedAt: item.updatedAt
      })).sort((a,b) => b.createdAt.localeCompare(a.createdAt)) });
    }

    if (action === 'member-status' && req.method === 'POST') {
      if (!admin(req)) return json(res, 401, { error: 'No autorizado.' });
      const id = cleanText(req.body?.id, 64);
      const status = cleanText(req.body?.status, 16);
      if (!/^[0-9a-f-]{36}$/i.test(id) || !['active', 'suspended'].includes(status)) return json(res, 400, { error: 'Miembro o estado no válido.' });
      const found = await readPath('community/members/' + id + '.json');
      if (!found) return json(res, 404, { error: 'Miembro no encontrado.' });
      found.value.status = status;
      found.value.updatedAt = new Date().toISOString();
      await write(found.blob.pathname, found.value);
      return json(res, 200, { ok: true, id, status });
    }

    if (action === 'moderate' && req.method === 'POST') {
      if (!admin(req)) return json(res, 401, { error: 'No autorizado.' });
      const type = cleanText(req.body?.type, 16);
      const id = cleanText(req.body?.id, 64);
      const parentId = cleanText(req.body?.parentId, 64);
      const path = type === 'post' ? 'community/posts/' + id + '.json' :
        type === 'comment' ? 'community/comments/' + parentId + '/' + id + '.json' :
        type === 'story' ? 'community/stories/' + id + '.json' :
        type === 'message' ? 'community/messages/' + id + '.json' :
        type === 'profile' ? 'community/members/' + id + '.json' : '';
      if (!path || !/^[0-9a-f-]{36}$/i.test(id) || (type === 'comment' && !/^[0-9a-f-]{36}$/i.test(parentId))) return json(res, 400, { error: 'Contenido no válido.' });
      const target = await readPath(path);
      if (!target) return json(res, 404, { error: 'Contenido no encontrado.' });
      if (type === 'profile') {
        target.value.status = 'suspended';
        target.value.updatedAt = new Date().toISOString();
      } else {
        target.value.hidden = true;
        target.value.hiddenAt = new Date().toISOString();
      }
      await write(path, target.value);
      const reportId = cleanText(req.body?.reportId, 64);
      if (reportId) {
        const report = await readPath('community/reports/' + reportId + '.json');
        if (report) {
          report.value.status = 'actioned';
          report.value.actionedAt = new Date().toISOString();
          await write(report.blob.pathname, report.value);
        }
      }
      return json(res, 200, { ok: true, hidden: true });
    }

    if (action === 'register' && req.method === 'POST') {
      const email = normalizedEmail(req.body?.email);
      const password = String(req.body?.password || '');
      const alias = cleanText(req.body?.alias, 40);
      if (req.body?.adultConfirmed !== true) return json(res, 400, { error: 'Debes confirmar que tienes 18 años o más.' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(res, 400, { error: 'Escribe un correo electrónico válido.' });
      if (password.length < 10 || password.length > 128) return json(res, 400, { error: 'La contraseña debe tener entre 10 y 128 caracteres.' });
      if (alias.length < 2) return json(res, 400, { error: 'Elige un alias de al menos 2 caracteres.' });
      const indexPath = emailIndexPath(email);
      if (await readPath(indexPath)) return json(res, 409, { error: 'Ya existe una cuenta con ese correo. Inicia sesión.' });
      const capacity = await list({ prefix: 'community/members/', limit: MAX_MEMBERS });
      if (capacity.blobs.length >= MAX_MEMBERS) return json(res, 409, { error: 'THE CIRCLE ha alcanzado el límite de 500 miembros de su primera etapa.' });
      const memberId = randomUUID();
      const salt = randomBytes(16).toString('hex');
      const member = { id: memberId, alias, bio: '', city: '', interests: [], desires: '', boundaries: '', showDesires: false, showBoundaries: false, avatarPath: null, status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      let reservation;
      try {
        reservation = await writeOnce(indexPath, { memberId, createdAt: new Date().toISOString() });
      } catch {
        return json(res, 409, { error: 'Ya existe una cuenta con ese correo. Inicia sesión.' });
      }
      try {
        await write('community/members/' + memberId + '.json', member);
        await write('community/credentials/' + memberId + '.json', { salt, hash: passwordHash(password, salt), email });
      } catch (error) {
        try { await del(reservation.url); } catch {}
        throw error;
      }
      setSession(res, memberId);
      return json(res, 201, { ok: true, member: { id: member.id, alias: member.alias } });
    }

    if (action === 'request-password-reset' && req.method === 'POST') {
      const email = normalizedEmail(req.body?.email);
      const from = process.env.THE_CIRCLE_EMAIL_FROM || '';
      const resendKey = process.env.RESEND_API_KEY || '';
      const publicUrl = (process.env.THE_CIRCLE_PUBLIC_URL || '').replace(/\/$/, '');
      if (!from || !resendKey || !/^https:\/\//.test(publicUrl)) {
        return json(res, 503, { error: 'La recuperación por correo aún no está configurada. Contacta al equipo de THE CIRCLE.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return json(res, 200, { ok: true, message: 'Si existe una cuenta con ese correo, recibirás instrucciones.' });
      }
      const indexed = await readPath(emailIndexPath(email));
      if (indexed) {
        const memberId = indexed.value.memberId;
        const token = randomBytes(32).toString('base64url');
        const tokenHash = createHash('sha256').update(token).digest('hex');
        const resetPath = 'community/password-reset-tokens/' + tokenHash + '.json';
        await writeOnce(resetPath, { memberId, expiresAt: Date.now() + 30 * 60 * 1000 });
        const resetUrl = publicUrl + '/?reset=' + encodeURIComponent(token);
        const sent = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + resendKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from,
            to: [email],
            subject: 'Recupera tu acceso a THE CIRCLE',
            html: '<div style="font-family:Arial,sans-serif;background:#171416;color:#F3E8E8;padding:32px"><h1 style="color:#F2D39A">THE CIRCLE</h1><p>Recibimos una solicitud para cambiar la contraseña de tu cuenta.</p><p><a href="' + resetUrl + '" style="display:inline-block;background:#8F1028;color:#fff;padding:14px 22px;text-decoration:none">Crear una contraseña nueva</a></p><p>Este enlace vence en 30 minutos y solo puede utilizarse una vez. Si no solicitaste el cambio, ignora este mensaje.</p></div>'
          })
        });
        if (!sent.ok) {
          const saved = await readPath(resetPath);
          if (saved) await del(saved.blob.url).catch(() => {});
          return json(res, 502, { error: 'No pudimos enviar el correo de recuperación. Inténtalo más tarde.' });
        }
      }
      return json(res, 200, { ok: true, message: 'Si existe una cuenta con ese correo, recibirás instrucciones para recuperar el acceso.' });
    }

    if (action === 'reset-password' && req.method === 'POST') {
      const token = cleanText(req.body?.token, 128);
      const password = String(req.body?.password || '');
      if (password.length < 10 || password.length > 128) return json(res, 400, { error: 'La nueva contraseña debe tener entre 10 y 128 caracteres.' });
      if (!/^[A-Za-z0-9_-]{40,100}$/.test(token)) return json(res, 400, { error: 'El enlace de recuperación no es válido o ha vencido.' });
      const tokenHash = createHash('sha256').update(token).digest('hex');
      const resetPath = 'community/password-reset-tokens/' + tokenHash + '.json';
      const reset = await readPath(resetPath);
      if (!reset || reset.value.expiresAt < Date.now()) return json(res, 400, { error: 'El enlace de recuperación no es válido o ha vencido. Solicita uno nuevo.' });
      const credentialPath = 'community/credentials/' + reset.value.memberId + '.json';
      const credential = await readPath(credentialPath);
      if (!credential) return json(res, 400, { error: 'No se pudo recuperar esta cuenta. Solicita un nuevo enlace.' });
      const salt = randomBytes(16).toString('hex');
      credential.value.salt = salt;
      credential.value.hash = passwordHash(password, salt);
      await write(credentialPath, credential.value);
      await del(reset.blob.url);
      return json(res, 200, { ok: true, message: 'Tu contraseña se actualizó. Ya puedes iniciar sesión.' });
    }

    if (action === 'login' && req.method === 'POST') {
      const email = normalizedEmail(req.body?.email);
      const password = String(req.body?.password || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) return json(res, 400, { error: 'Revisa tu correo y contraseña.' });
      const indexed = await readPath(emailIndexPath(email));
      if (!indexed) return json(res, 401, { error: 'Correo o contraseña incorrectos.' });
      const memberRecord = await readPath('community/members/' + indexed.value.memberId + '.json');
      const credential = await readPath('community/credentials/' + indexed.value.memberId + '.json');
      if (!memberRecord || memberRecord.value.status !== 'active' || !credential) return json(res, 403, { error: 'Esta cuenta no está disponible.' });
      const expected = Buffer.from(credential.value.hash, 'hex');
      const actual = Buffer.from(passwordHash(password, credential.value.salt), 'hex');
      if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return json(res, 401, { error: 'Correo o contraseña incorrectos.' });
      setSession(res, memberRecord.value.id);
      return json(res, 200, { ok: true, member: { id: memberRecord.value.id, alias: memberRecord.value.alias } });
    }

    if (action === 'logout' && req.method === 'POST') {
      clearSession(res);
      return json(res, 200, { ok: true });
    }

    const member = await memberFor(req);
    if (!member) return json(res, 401, { error: 'Inicia sesión para acceder a la comunidad.' });


    // Persistent thematic communities: groups, membership and moderated admission.
    const groupPath = id => 'community/groups/' + id + '.json';
    const groupMemberPath = (groupId, memberId) => 'community/group-members/' + groupId + '/' + memberId + '.json';
    const groupRequestPath = (groupId, memberId) => 'community/group-requests/' + groupId + '/' + memberId + '.json';
    const groupIdFrom = value => cleanText(value, 64);
    const readGroup = async id => /^[0-9a-f-]{36}$/i.test(id) ? readPath(groupPath(id)) : null;
    const readGroupMembership = async (groupId, memberId = member.id) => readPath(groupMemberPath(groupId, memberId));
    const canManageGroup = (group, membership) => Boolean(group && membership && ['owner', 'moderator'].includes(membership.value.role));
    const canViewPost = async post => {
      if (!post?.groupId) return true;
      const [group, membership] = await Promise.all([readGroup(post.groupId), readGroupMembership(post.groupId)]);
      return Boolean(group && group.value.status === 'active' && membership && membership.value.status === 'active');
    };
    
    if (action === 'groups' && req.method === 'GET') {
      const [groupBlobs, memberships, pending] = await Promise.all([
        listAll('community/groups/'), listAll('community/group-members/'), listAll('community/group-requests/')
      ]);
      const [groupRecords, membershipRecords, requestRecords] = await Promise.all([
        Promise.all(groupBlobs.blobs.map(async blob => { try { return { blob, value: await readBlob(blob) }; } catch { return null; } })),
        Promise.all(memberships.blobs.map(async blob => { try { return { blob, value: await readBlob(blob) }; } catch { return null; } })),
        Promise.all(pending.blobs.map(async blob => { try { return { blob, value: await readBlob(blob) }; } catch { return null; } }))
      ]);
      const visible = groupRecords.filter(item => item && item.value.status === 'active').map(item => {
        const group = item.value;
        const mine = membershipRecords.find(entry => entry && entry.value.groupId === group.id && entry.value.memberId === member.id);
        const request = requestRecords.find(entry => entry && entry.value.groupId === group.id && entry.value.memberId === member.id && entry.value.status === 'pending');
        const memberCount = membershipRecords.filter(entry => entry && entry.value.groupId === group.id && entry.value.status === 'active').length;
        return { id: group.id, name: group.name, description: group.description, rules: group.rules, joinMode: group.joinMode, createdBy: group.createdBy, createdByAlias: group.createdByAlias, createdAt: group.createdAt, memberCount, role: mine?.value.role || null, membershipStatus: mine ? 'member' : request ? 'pending' : 'none' };
      });
      visible.sort((a,b) => b.memberCount - a.memberCount || a.name.localeCompare(b.name, 'es'));
      return json(res, 200, { groups: visible });
    }

    if (action === 'group-create' && req.method === 'POST') {
      const name = cleanText(req.body?.name, 64);
      const description = cleanText(req.body?.description, 500);
      const rules = cleanText(req.body?.rules, 1200);
      const joinMode = req.body?.joinMode === 'approval' ? 'approval' : 'open';
      if (name.length < 3 || description.length < 30 || rules.length < 20) {
        return json(res, 400, { error: 'El nombre debe tener al menos 3 caracteres, la descripción 30 y las reglas 20.' });
      }
      const owned = await listAll('community/groups/');
      const ownedGroups = await Promise.all(owned.blobs.map(async blob => { try { return await readBlob(blob); } catch { return null; } }));
      if (ownedGroups.filter(group => group && group.createdBy === member.id && group.status === 'active').length >= 5) {
        return json(res, 409, { error: 'Puedes crear hasta 5 comunidades durante esta primera etapa.' });
      }
      const group = { id: randomUUID(), name, description, rules, joinMode, createdBy: member.id, createdByAlias: member.alias, status: 'active', createdAt: new Date().toISOString() };
      await writeOnce(groupPath(group.id), group);
      await writeOnce(groupMemberPath(group.id, member.id), { groupId: group.id, memberId: member.id, alias: member.alias, role: 'owner', status: 'active', joinedAt: group.createdAt });
      return json(res, 201, { ok: true, group: { ...group, memberCount: 1, role: 'owner', membershipStatus: 'member' } });
    }

    if (action === 'group-join' && req.method === 'POST') {
      const id = groupIdFrom(req.body?.groupId);
      const groupRecord = await readGroup(id);
      if (!groupRecord || groupRecord.value.status !== 'active') return json(res, 404, { error: 'Comunidad no encontrada.' });
      const existing = await readGroupMembership(id);
      if (existing?.value.status === 'active') return json(res, 200, { ok: true, status: 'member' });
      const requestRecord = await readPath(groupRequestPath(id, member.id));
      if (requestRecord?.value.status === 'pending') return json(res, 200, { ok: true, status: 'pending' });
      if (groupRecord.value.joinMode === 'approval') {
        await write(groupRequestPath(id, member.id), { groupId: id, memberId: member.id, alias: member.alias, status: 'pending', createdAt: new Date().toISOString() });
        return json(res, 201, { ok: true, status: 'pending' });
      }
      await write(groupMemberPath(id, member.id), { groupId: id, memberId: member.id, alias: member.alias, role: 'member', status: 'active', joinedAt: new Date().toISOString() });
      if (requestRecord) { requestRecord.value.status = 'accepted'; requestRecord.value.respondedAt = new Date().toISOString(); await write(requestRecord.blob.pathname, requestRecord.value); }
      return json(res, 201, { ok: true, status: 'member' });
    }

    if (action === 'group-leave' && req.method === 'POST') {
      const id = groupIdFrom(req.body?.groupId);
      const groupRecord = await readGroup(id);
      const membership = await readGroupMembership(id);
      if (!groupRecord || !membership || membership.value.status !== 'active') return json(res, 404, { error: 'No perteneces a esta comunidad.' });
      if (membership.value.role === 'owner') return json(res, 409, { error: 'La persona creadora debe transferir la responsabilidad antes de salir.' });
      await del(membership.blob.url);
      return json(res, 200, { ok: true });
    }

    if (action === 'group-requests' && req.method === 'GET') {
      const id = groupIdFrom(req.query?.groupId);
      const groupRecord = await readGroup(id);
      const membership = await readGroupMembership(id);
      if (!groupRecord || !canManageGroup(groupRecord.value, membership)) return json(res, 403, { error: 'No tienes permisos para gestionar esta comunidad.' });
      const found = await list({ prefix: 'community/group-requests/' + id + '/', limit: 500 });
      const requests = (await Promise.all(found.blobs.map(async blob => { try { return await readBlob(blob); } catch { return null; } })))
        .filter(item => item && item.status === 'pending').sort((a,b) => a.createdAt.localeCompare(b.createdAt));
      return json(res, 200, { requests });
    }

    if (action === 'group-request-response' && req.method === 'POST') {
      const id = groupIdFrom(req.body?.groupId);
      const memberId = groupIdFrom(req.body?.memberId);
      const decision = cleanText(req.body?.decision, 16);
      const groupRecord = await readGroup(id);
      const membership = await readGroupMembership(id);
      if (!groupRecord || !canManageGroup(groupRecord.value, membership)) return json(res, 403, { error: 'No tienes permisos para gestionar esta comunidad.' });
      if (!/^[0-9a-f-]{36}$/i.test(memberId) || !['approve', 'decline'].includes(decision) || memberId === groupRecord.value.createdBy) return json(res, 400, { error: 'Solicitud no válida.' });
      const requestRecord = await readPath(groupRequestPath(id, memberId));
      if (!requestRecord || requestRecord.value.status !== 'pending') return json(res, 404, { error: 'La solicitud ya no está pendiente.' });
      if (decision === 'approve') {
        await write(groupMemberPath(id, memberId), { groupId: id, memberId, alias: requestRecord.value.alias, role: 'member', status: 'active', joinedAt: new Date().toISOString() });
      }
      requestRecord.value.status = decision === 'approve' ? 'accepted' : 'declined';
      requestRecord.value.respondedAt = new Date().toISOString();
      requestRecord.value.respondedBy = member.id;
      await write(requestRecord.blob.pathname, requestRecord.value);
      return json(res, 200, { ok: true, status: requestRecord.value.status });
    }

    if (action === 'partner-inquiry' && req.method === 'POST') {
      const organization = cleanText(req.body?.organization, 100);
      const type = cleanText(req.body?.type, 80);
      const contact = cleanText(req.body?.contact, 80);
      const email = normalizedEmail(req.body?.email);
      const message = cleanText(req.body?.message, 1800);
      if (!organization || !type || !contact || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
        return json(res, 400, { error: 'Completa los datos y describe la colaboración con al menos 20 caracteres.' });
      }
      const inquiry = {
        id: randomUUID(), memberId: member.id, memberAlias: member.alias,
        organization, type, contact, email, message,
        status: 'new', createdAt: new Date().toISOString()
      };
      await write('community/partner-inquiries/' + inquiry.id + '.json', inquiry);
      return json(res, 201, { ok: true, id: inquiry.id });
    }

    if (action === 'admin-partner-inquiries' && req.method === 'GET') {
      if (!admin(req)) return json(res, 401, { error: 'No autorizado.' });
      const found = await list({ prefix: 'community/partner-inquiries/', limit: 200 });
      const inquiries = await Promise.all(found.blobs.map(readBlob));
      inquiries.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
      return json(res, 200, { inquiries });
    }

    if (action === 'delete-account' && req.method === 'POST') {
      const [credential, memberRecord] = await Promise.all([
        readPath('community/credentials/' + member.id + '.json'),
        readPath('community/members/' + member.id + '.json')
      ]);
      if (!memberRecord) return json(res, 409, { error: 'No se pudo verificar el estado de la cuenta. No se realizó la eliminación.' });

      const prefixes = [
        'community/posts/', 'community/stories/', 'community/messages/',
        'community/comments/', 'community/reactions/', 'community/reports/',
        'community/connections/', 'community/contact-requests/',
        'community/password-reset-tokens/', 'community/partner-inquiries/'
      ];
      const collections = await Promise.all(prefixes.map(listAll));
      const [postBlobs, storyBlobs, messageBlobs, commentBlobs, reactionBlobs, reportBlobs,
        connectionBlobs, contactRequestBlobs, resetTokenBlobs, partnerInquiryBlobs] = collections;
      const readCollection = blobs => Promise.all(blobs.map(async blob => ({ blob, value: await readBlob(blob) })));
      const [posts, stories, messages, comments, reactions, reports, connections, contactRequests, resetTokens, partnerInquiries] =
        await Promise.all([postBlobs, storyBlobs, messageBlobs, commentBlobs, reactionBlobs, reportBlobs,
          connectionBlobs, contactRequestBlobs, resetTokenBlobs, partnerInquiryBlobs].map(readCollection));

      const ownPostIds = new Set(posts.filter(item => item.value.authorId === member.id).map(item => item.value.id));
      const ownMediaIds = [
        ...posts.filter(item => item.value.authorId === member.id && item.value.mediaId).map(item => item.value.mediaId),
        ...stories.filter(item => item.value.authorId === member.id && item.value.mediaId).map(item => item.value.mediaId)
      ];
      const removeUrls = new Set([
        ...posts.filter(item => item.value.authorId === member.id).map(item => item.blob.url),
        ...stories.filter(item => item.value.authorId === member.id).map(item => item.blob.url),
        ...messages.filter(item => item.value.fromId === member.id || item.value.toId === member.id).map(item => item.blob.url),
        ...comments.filter(item => item.value.authorId === member.id || ownPostIds.has(item.value.postId)).map(item => item.blob.url),
        ...reactions.filter(item => item.value.memberId === member.id || ownPostIds.has(item.value.postId)).map(item => item.blob.url),
        ...reports.filter(item => item.value.reporterId === member.id).map(item => item.blob.url),
        ...connections.filter(item => item.value.memberIds?.includes(member.id) || item.blob.pathname.includes(member.id)).map(item => item.blob.url),
        ...contactRequests.filter(item => item.value.fromId === member.id || item.value.toId === member.id || item.blob.pathname.includes(member.id)).map(item => item.blob.url),
        ...resetTokens.filter(item => item.value.memberId === member.id).map(item => item.blob.url),
        ...partnerInquiries.filter(item => item.value.memberId === member.id).map(item => item.blob.url)
      ]);
      const mediaPaths = [
        ...ownMediaIds.map(id => 'community/media/' + id),
        ...(memberRecord.value.avatarPath ? [memberRecord.value.avatarPath] : [])
      ];
      const [recordDeletes, mediaDeletes] = await Promise.all([
        Promise.allSettled([...removeUrls].map(url => del(url))),
        Promise.allSettled(mediaPaths.map(path => deleteMedia(path)))
      ]);
      const failed = [...recordDeletes, ...mediaDeletes].filter(result => result.status === 'rejected').length;
      if (failed) return json(res, 500, { error: 'La eliminación quedó incompleta por un fallo de almacenamiento. La cuenta se conserva para permitir reintentar; vuelve a intentarlo antes de crear otra cuenta.' });

      const emailIndexes = credential?.value?.email
        ? [await readPath(emailIndexPath(credential.value.email))].filter(Boolean)
        : await Promise.all((await listAll('community/email/')).map(async blob => ({ blob, value: await readBlob(blob) })))
          .then(items => items.filter(item => item.value.memberId === member.id));
      const finalDeletes = await Promise.allSettled([
        ...(credential ? [del(credential.blob.url)] : []),
        ...emailIndexes.map(item => del(item.blob.url)),
        del(memberRecord.blob.url)
      ]);
      if (finalDeletes.some(result => result.status === 'rejected')) {
        return json(res, 500, { error: 'Se eliminaron los datos asociados, pero no se pudo cerrar por completo el registro de la cuenta. Contacta al equipo para completar la operación.' });
      }
      clearSession(res);
      return json(res, 200, { ok: true, deleted: true });
    }

    if (action === 'block' && req.method === 'POST') {
      const targetId = cleanText(req.body?.memberId, 64);
      if (!/^[0-9a-f-]{36}$/i.test(targetId) || targetId === member.id) return json(res, 400, { error: 'Miembro no válido.' });
      const target = await readPath('community/members/' + targetId + '.json');
      if (!target || target.value.status !== 'active') return json(res, 404, { error: 'Miembro no encontrado.' });
      const blocked = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      blocked.add(targetId);
      member.blockedMemberIds = [...blocked];
      member.updatedAt = new Date().toISOString();
      await write('community/members/' + member.id + '.json', member);
      const connectionPath = 'community/connections/' + [member.id, targetId].sort().join('--') + '.json';
      const connection = await readPath(connectionPath);
      if (connection) {
        connection.value.status = 'revoked';
        connection.value.revokedAt = new Date().toISOString();
        connection.value.revokedBy = member.id;
        await write(connectionPath, connection.value);
      }
      for (const requestPath of [
        'community/contact-requests/' + member.id + '--' + targetId + '.json',
        'community/contact-requests/' + targetId + '--' + member.id + '.json'
      ]) {
        const pending = await readPath(requestPath);
        if (pending && pending.value.status === 'pending') {
          pending.value.status = 'cancelled';
          pending.value.respondedAt = new Date().toISOString();
          await write(requestPath, pending.value);
        }
      }
      return json(res, 200, { ok: true, blockedMemberIds: member.blockedMemberIds });
    }

    if (action === 'unblock' && req.method === 'POST') {
      const targetId = cleanText(req.body?.memberId, 64);
      member.blockedMemberIds = (Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []).filter(id => id !== targetId);
      member.updatedAt = new Date().toISOString();
      await write('community/members/' + member.id + '.json', member);
      return json(res, 200, { ok: true, blockedMemberIds: member.blockedMemberIds });
    }

    if (action === 'blocked' && req.method === 'GET') {
      const ids = Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : [];
      const blocked = await Promise.all(ids.map(id => readPath('community/members/' + id + '.json')));
      return json(res, 200, { members: blocked.filter(item => item && item.value.status === 'active').map(item => ({
        id: item.value.id, alias: item.value.alias, city: item.value.city || ''
      })) });
    }

    if (action === 'report' && req.method === 'POST') {
      const type = cleanText(req.body?.type, 16);
      const id = cleanText(req.body?.id, 64);
      const parentId = cleanText(req.body?.parentId, 64);
      const reason = cleanText(req.body?.reason, 240);
      const path = type === 'post' ? 'community/posts/' + id + '.json' :
        type === 'comment' ? 'community/comments/' + parentId + '/' + id + '.json' :
        type === 'story' ? 'community/stories/' + id + '.json' :
        type === 'profile' ? 'community/members/' + id + '.json' :
        type === 'message' ? 'community/messages/' + id + '.json' : '';
      if (!path || !/^[0-9a-f-]{36}$/i.test(id) || (type === 'comment' && !/^[0-9a-f-]{36}$/i.test(parentId)) || reason.length < 3) return json(res, 400, { error: 'Selecciona un motivo válido para la denuncia.' });
      const target = await readPath(path);
      if (!target || target.value.hidden || (type === 'profile' && target.value.status !== 'active')) return json(res, 404, { error: 'Contenido no disponible.' });
      const authorId = type === 'profile' ? id : type === 'message' ? target.value.fromId : target.value.authorId;
      if (authorId === member.id) return json(res, 400, { error: 'No puedes denunciar tu propio contenido.' });
      if (type === 'comment' && target.value.postId !== parentId) return json(res, 400, { error: 'El comentario no corresponde a esa publicación.' });
      if (type === 'comment' || type === 'post') {
        const postId = type === 'post' ? id : parentId;
        const post = await readPath('community/posts/' + postId + '.json');
        if (!post || post.value.hidden) return json(res, 404, { error: 'Publicación no disponible.' });
        const postAuthor = await readPath('community/members/' + post.value.authorId + '.json');
        if (!postAuthor || postAuthor.value.status !== 'active' || (Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(post.value.authorId)) || (Array.isArray(postAuthor.value.blockedMemberIds) && postAuthor.value.blockedMemberIds.includes(member.id))) return json(res, 404, { error: 'Contenido no disponible.' });
        if (type === 'comment') {
          const commentAuthor = await readPath('community/members/' + authorId + '.json');
          if (!commentAuthor || commentAuthor.value.status !== 'active' || (Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(authorId)) || (Array.isArray(commentAuthor.value.blockedMemberIds) && commentAuthor.value.blockedMemberIds.includes(member.id))) return json(res, 404, { error: 'Comentario no disponible.' });
        }
      }
      if (type === 'story' && (target.value.expiresAt <= Date.now() || target.value.status !== 'active')) return json(res, 404, { error: 'Historia no disponible.' });
      if (type === 'story') {
        const author = await readPath('community/members/' + target.value.authorId + '.json');
        if (!author || author.value.status !== 'active' || (Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(target.value.authorId)) || (Array.isArray(author.value.blockedMemberIds) && author.value.blockedMemberIds.includes(member.id))) return json(res, 404, { error: 'Historia no disponible.' });
      }
      if (type === 'profile') {
        const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
        const owner = await readPath('community/members/' + id + '.json');
        if (!owner || owner.value.status !== 'active' || hiddenIds.has(id) || (Array.isArray(owner.value.blockedMemberIds) && owner.value.blockedMemberIds.includes(member.id))) return json(res, 404, { error: 'Perfil no disponible.' });
      }
      if (type === 'message' && target.value.fromId !== member.id && target.value.toId !== member.id) return json(res, 403, { error: 'No puedes denunciar una conversación ajena.' });
      const report = { id: randomUUID(), type, targetId: id, parentId, reason, reporterId: member.id, authorId, createdAt: new Date().toISOString(), status: 'open' };
      await write('community/reports/' + report.id + '.json', report);
      return json(res, 201, { ok: true });
    }

    if (action === 'me' && req.method === 'GET') {
      return json(res, 200, { member: { id: member.id, alias: member.alias, bio: member.bio, city: member.city, interests: member.interests, desires: member.desires || '', boundaries: member.boundaries || '', showDesires: Boolean(member.showDesires), showBoundaries: Boolean(member.showBoundaries), hasAvatar: Boolean(member.avatarPath) } });
    }

    if (action === 'profile' && req.method === 'PATCH') {
      member.alias = cleanText(req.body?.alias, 48) || member.alias;
      member.bio = cleanText(req.body?.bio, 280);
      member.city = cleanText(req.body?.city, 80);
      member.interests = Array.isArray(req.body?.interests) ? req.body.interests.slice(0, 12).map(x => cleanText(x, 32)).filter(Boolean) : member.interests;
      member.desires = cleanText(req.body?.desires, 500);
      member.boundaries = cleanText(req.body?.boundaries, 500);
      member.showDesires = req.body?.showDesires === true;
      member.showBoundaries = req.body?.showBoundaries === true;
      member.updatedAt = new Date().toISOString();
      await write('community/members/' + member.id + '.json', member);
      return json(res, 200, { ok: true, member: { id: member.id, alias: member.alias, bio: member.bio, city: member.city, interests: member.interests, desires: member.desires || '', boundaries: member.boundaries || '', showDesires: Boolean(member.showDesires), showBoundaries: Boolean(member.showBoundaries), hasAvatar: Boolean(member.avatarPath) } });
    }

    if (action === 'avatar' && req.method === 'POST') {
      const mime = cleanText(req.body?.mime, 40);
      const encoded = cleanText(req.body?.data, 2_200_000);
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime) || !encoded) return json(res, 400, { error: 'Formato no admitido. Usa JPG, PNG o WebP.' });
      const bytes = Buffer.from(encoded, 'base64');
      if (!bytes.length || bytes.length > 1_500_000) return json(res, 413, { error: 'La imagen debe pesar como máximo 1,5 MB.' });
      const ext = mime === 'image/jpeg' ? 'jpg' : mime.split('/')[1];
      const path = 'community/avatars/' + member.id + '.' + ext;
      const previousPath = member.avatarPath;
      await storeMedia(path, bytes, mime, true);
      member.avatarPath = path;
      member.updatedAt = new Date().toISOString();
      await write('community/members/' + member.id + '.json', member);
      if (previousPath && previousPath !== path) await deleteMedia(previousPath).catch(() => {});
      return json(res, 200, { ok: true });
    }

    if (action === 'member-profile' && req.method === 'GET') {
      const targetId = cleanText(req.query?.id, 64);
      if (!/^[0-9a-f-]{36}$/i.test(targetId) || targetId === member.id) return json(res, 400, { error: 'Perfil no válido.' });
      const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      const target = await readPath('community/members/' + targetId + '.json');
      if (!target || target.value.status !== 'active' || hiddenIds.has(targetId) || (Array.isArray(target.value.blockedMemberIds) && target.value.blockedMemberIds.includes(member.id))) return json(res, 404, { error: 'Este perfil no está disponible.' });
      const p = target.value;
      return json(res, 200, { profile: { id:p.id, alias:p.alias, bio:p.bio||'', city:p.city||'', interests:Array.isArray(p.interests)?p.interests:[], desires:p.showDesires?(p.desires||''):'', boundaries:p.showBoundaries?(p.boundaries||''):'', hasAvatar:Boolean(p.avatarPath) } });
    }

    if (action === 'members' && req.method === 'GET') {
      const found = await list({ prefix: 'community/members/', limit: 500 });
      const allMembers = (await Promise.all(found.blobs.map(readBlob))).filter(item => item.status === 'active');
      const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      allMembers.filter(item => Array.isArray(item.blockedMemberIds) && item.blockedMemberIds.includes(member.id)).forEach(item => hiddenIds.add(item.id));
      const members = allMembers.filter(item => item.id !== member.id && !hiddenIds.has(item.id)).map(item => ({
        id: item.id, alias: item.alias, bio: item.bio || '', city: item.city || '',
        interests: Array.isArray(item.interests) ? item.interests : [], desires: item.showDesires ? (item.desires || '') : '', boundaries: item.showBoundaries ? (item.boundaries || '') : '', hasAvatar: Boolean(item.avatarPath)
      })).sort((a, b) => a.alias.localeCompare(b.alias, 'es'));
      return json(res, 200, { members });
    }

    if (action === 'avatar' && req.method === 'GET') {
      const targetId = cleanText(req.query?.memberId, 64) || member.id;
      if (!/^[0-9a-f-]{36}$/i.test(targetId)) return res.status(400).end();
      const target = targetId === member.id ? member : (await readPath('community/members/' + targetId + '.json'))?.value;
      if (!target || target.status !== 'active' || !target.avatarPath) return res.status(404).end();
      if (targetId !== member.id && ((Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(targetId)) || (Array.isArray(target.blockedMemberIds) && target.blockedMemberIds.includes(member.id)))) return res.status(404).end();
      const media = await readMedia(target.avatarPath);
      if (!media) return res.status(404).end();
      res.setHeader('Content-Type', media.contentType || 'image/jpeg');
      res.setHeader('Cache-Control', 'private, no-store');
      return res.status(200).send(media.bytes);
    }

    if (action === 'feed' && req.method === 'GET') {
      const memberBlobs = await list({ prefix: 'community/members/', limit: 500 });
      const allMembers = await Promise.all(memberBlobs.blobs.map(readBlob));
      const activeMemberIds = new Set(allMembers.filter(item => item.status === 'active').map(item => item.id));
      const memberById = new Map(allMembers.map(item => [item.id, item]));
      const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      allMembers.filter(item => Array.isArray(item.blockedMemberIds) && item.blockedMemberIds.includes(member.id)).forEach(item => hiddenIds.add(item.id));
      const groupId = cleanText(req.query?.groupId, 64);
      if (groupId) {
        const groupRecord = await readGroup(groupId);
        const membership = await readGroupMembership(groupId);
        if (!groupRecord || groupRecord.value.status !== 'active' || !membership || membership.value.status !== 'active') {
          return json(res, 403, { error: 'Únete a esta comunidad para ver sus publicaciones.' });
        }
      }
      const found = await list({ prefix: 'community/posts/', limit: 100 });
      const posts = await Promise.all(found.blobs.map(async blob => {
        const post = await readBlob(blob);
        if (groupId ? post.groupId !== groupId : Boolean(post.groupId)) return null;
        if (!activeMemberIds.has(post.authorId) || hiddenIds.has(post.authorId)) return null;
        const commentsFound = await list({ prefix: 'community/comments/' + post.id + '/', limit: 100 });
        const comments = (await Promise.all(commentsFound.blobs.map(readBlob))).filter(item => activeMemberIds.has(item.authorId) && !item.hidden && !hiddenIds.has(item.authorId)).map(item => ({ ...item, authorHasAvatar: Boolean(memberById.get(item.authorId)?.avatarPath) }));
        comments.sort((a,b) => a.createdAt.localeCompare(b.createdAt));
        const reactions = await list({ prefix: 'community/reactions/' + post.id + '/', limit: MAX_MEMBERS });
        return { ...post, authorHasAvatar: Boolean(memberById.get(post.authorId)?.avatarPath), comments, reactionCount: reactions.blobs.length, reactedByMe: reactions.blobs.some(item => item.pathname === 'community/reactions/' + post.id + '/' + member.id + '.json') };
      }));
      const visiblePosts = posts.filter(item => item && !item.hidden);
      visiblePosts.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
      return json(res, 200, { posts: visiblePosts });
    }

    if (action === 'react' && req.method === 'POST') {
      const postId = cleanText(req.body?.postId, 64);
      if (!/^[0-9a-f-]{36}$/i.test(postId)) return json(res, 400, { error: 'Publicación no válida.' });
      const post = await readPath('community/posts/' + postId + '.json');
      if (!post || post.value.hidden || !(await canViewPost(post.value))) return json(res, 404, { error: 'Publicación no encontrada.' });
      const author = await readPath('community/members/' + post.value.authorId + '.json');
      const blocked = Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(post.value.authorId);
      const blockedByAuthor = Array.isArray(author?.value?.blockedMemberIds) && author.value.blockedMemberIds.includes(member.id);
      if (!author || author.value.status !== 'active' || blocked || blockedByAuthor) return json(res, 404, { error: 'Publicación no disponible.' });
      const reactionPath = 'community/reactions/' + postId + '/' + member.id + '.json';
      const existing = await readPath(reactionPath);
      if (existing) {
        await del(existing.blob.url);
        return json(res, 200, { ok: true, reacted: false });
      }
      await write(reactionPath, { postId, memberId: member.id, createdAt: new Date().toISOString() });
      return json(res, 200, { ok: true, reacted: true });
    }

    if (action === 'stories' && req.method === 'GET') {
      const [found, memberBlobs] = await Promise.all([
        list({ prefix: 'community/stories/', limit: 500 }),
        list({ prefix: 'community/members/', limit: 500 })
      ]);
      const memberRecords = await Promise.all(memberBlobs.blobs.map(async blob => {
        try { return await readBlob(blob); } catch { return null; }
      }));
      const allMembers = memberRecords.filter(Boolean);
      const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      allMembers.filter(item => Array.isArray(item.blockedMemberIds) && item.blockedMemberIds.includes(member.id)).forEach(item => hiddenIds.add(item.id));
      const activeIds = new Set(allMembers.filter(item => item.status === 'active').map(item => item.id));
      const storyRecords = await Promise.all(found.blobs.map(async blob => {
        try { return await readBlob(blob); } catch { return null; }
      }));
      const stories = storyRecords
        .filter(value => value && Number.isFinite(value.expiresAt) && value.expiresAt > Date.now() && value.status === 'active' && !value.hidden && activeIds.has(value.authorId) && !hiddenIds.has(value.authorId))
        .map(value => ({ id:value.id, authorId:value.authorId, authorAlias:value.authorAlias, body:value.body, mediaId:value.mediaId || null, createdAt:value.createdAt, expiresAt:value.expiresAt }));
      stories.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
      return json(res, 200, { stories });
    }

    if (action === 'story' && req.method === 'POST') {
      await purgeExpiredStories();
      const currentStories = await list({ prefix: 'community/stories/', limit: 500 });
      const ownStories = (await Promise.all(currentStories.blobs.map(async blob => {
        try { return await readBlob(blob); } catch { return null; }
      }))).filter(item => item && Number.isFinite(item.expiresAt) && item.expiresAt > Date.now() && item.status === 'active' && !item.hidden);
      if (ownStories.length >= 500) return json(res, 409, { error: 'La comunidad alcanzó el límite temporal de historias activas. Inténtalo más tarde.' });
      if (ownStories.filter(item => item.authorId === member.id).length >= 3) {
        return json(res, 429, { error: 'Puedes mantener hasta 3 historias activas al mismo tiempo.' });
      }
      const body = cleanText(req.body?.body, 420);
      const mime = cleanText(req.body?.mime, 40);
      const encoded = cleanText(req.body?.data, 2_200_000);
      let mediaId = null;
      if (encoded) {
        if (!['image/jpeg','image/png','image/webp'].includes(mime)) return json(res,400,{error:'Formato de imagen no válido.'});
        const bytes = Buffer.from(encoded,'base64');
        if (!bytes.length || bytes.length > 1_500_000) return json(res,413,{error:'La imagen debe pesar como máximo 1,5 MB.'});
        mediaId = randomUUID();
        await storeMedia('community/media/' + mediaId, bytes, mime, false);
      }
      if (!body && !mediaId) return json(res,400,{error:'Añade un texto o una imagen a tu historia.'});
      const story = {id:randomUUID(),authorId:member.id,authorAlias:member.alias,body,mediaId,createdAt:new Date().toISOString(),expiresAt:Date.now()+86400000,status:'active'};
      try {
        await write('community/stories/'+story.id+'.json',story);
      } catch (error) {
        if (mediaId) {
          await deleteMedia('community/media/' + mediaId).catch(() => {});
        }
        throw error;
      }
      return json(res,201,{ok:true,story:{...story}});
    }

    if (action === 'media' && req.method === 'GET') {
      const mediaId = cleanText(req.query?.id,64);
      if (!/^[0-9a-f-]{36}$/i.test(mediaId)) return res.status(404).end();
      const postId = cleanText(req.query?.postId,64);
      const storyId = cleanText(req.query?.storyId,64);
      let allowed = false;
      const hiddenIds = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      if (postId) {
        const post = await readPath('community/posts/'+postId+'.json');
        if (post && !post.value.hidden && post.value.mediaId===mediaId && await canViewPost(post.value)) {
          const author = await readPath('community/members/'+post.value.authorId+'.json');
          allowed = Boolean(author && author.value.status==='active' && !hiddenIds.has(post.value.authorId) && !(Array.isArray(author.value.blockedMemberIds) && author.value.blockedMemberIds.includes(member.id)));
        }
      }
      if (storyId) {
        const story = await readPath('community/stories/'+storyId+'.json');
        if (story && story.value.expiresAt>Date.now() && story.value.status==='active' && !story.value.hidden && story.value.mediaId===mediaId) {
          const author = await readPath('community/members/'+story.value.authorId+'.json');
          allowed = Boolean(author && author.value.status==='active' && !hiddenIds.has(story.value.authorId) && !(Array.isArray(author.value.blockedMemberIds) && author.value.blockedMemberIds.includes(member.id)));
        }
      }
      if (!allowed) return res.status(404).end();
      const media = await readMedia('community/media/' + mediaId);
      if (!media) return res.status(404).end();
      res.setHeader('Content-Type', media.contentType || 'image/jpeg');
      res.setHeader('Cache-Control', 'private, no-store');
      return res.status(200).send(media.bytes);
    }

    if (action === 'contact-requests' && req.method === 'GET') {
      const found = await list({ prefix: 'community/contact-requests/', limit: 1000 });
      const records = (await Promise.all(found.blobs.map(readBlob))).filter(item =>
        item.status === 'pending' && (item.fromId === member.id || item.toId === member.id)
      );
      const otherIds = [...new Set(records.map(item => item.fromId === member.id ? item.toId : item.fromId))];
      const others = await Promise.all(otherIds.map(id => readPath('community/members/' + id + '.json')));
      const byId = new Map(others.filter(Boolean).map(item => [item.value.id, item.value]));
      const visible = records.filter(item => {
        const other = byId.get(item.fromId === member.id ? item.toId : item.fromId);
        return other && other.status === 'active' &&
          !(Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(other.id)) &&
          !(Array.isArray(other.blockedMemberIds) && other.blockedMemberIds.includes(member.id));
      }).map(item => {
        const other = byId.get(item.fromId === member.id ? item.toId : item.fromId);
        return { id: item.id, memberId: other.id, alias: other.alias, city: other.city || '', createdAt: item.createdAt, direction: item.toId === member.id ? 'incoming' : 'outgoing' };
      });
      const connectionsFound = await list({ prefix: 'community/connections/', limit: 1000 });
      const connectionRecords = await Promise.all(connectionsFound.blobs.map(readBlob));
      const connectedIds = [...new Set(connectionRecords.filter(item => item.status === 'accepted' && Array.isArray(item.memberIds) && item.memberIds.includes(member.id)).map(item => item.memberIds.find(id => id !== member.id)).filter(Boolean))];
      return json(res, 200, { incoming: visible.filter(item => item.direction === 'incoming'), outgoing: visible.filter(item => item.direction === 'outgoing'), connectedIds });
    }

    if (action === 'request-contact' && req.method === 'POST') {
      const toId = cleanText(req.body?.toId, 64);
      if (!/^[0-9a-f-]{36}$/i.test(toId) || toId === member.id) return json(res, 400, { error: 'Miembro no válido.' });
      const target = await readPath('community/members/' + toId + '.json');
      if (!target || target.value.status !== 'active') return json(res, 404, { error: 'Esta persona no está disponible.' });
      const blocked = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      if (blocked.has(toId) || (Array.isArray(target.value.blockedMemberIds) && target.value.blockedMemberIds.includes(member.id))) return json(res, 403, { error: 'No puedes solicitar contacto con esta persona.' });
      const connectionPath = 'community/connections/' + [member.id, toId].sort().join('--') + '.json';
      const connection = await readPath(connectionPath);
      if (connection?.value.status === 'accepted') return json(res, 409, { error: 'Ya tienen una conexión aceptada. Puedes escribir desde Mensajes.' });
      const reverseRequest = await readPath('community/contact-requests/' + toId + '--' + member.id + '.json');
      if (reverseRequest?.value.status === 'pending') return json(res, 409, { error: 'Esta persona ya te envió una solicitud. Puedes aceptarla desde Solicitudes recibidas.' });
      const requestPath = 'community/contact-requests/' + member.id + '--' + toId + '.json';
      const existing = await readPath(requestPath);
      if (existing?.value.status === 'pending') return json(res, 409, { error: 'Tu solicitud ya está pendiente.' });
      const request = { id: member.id + '--' + toId, fromId: member.id, toId, status: 'pending', createdAt: new Date().toISOString() };
      if (existing) await write(requestPath, request);
      else await writeOnce(requestPath, request);
      return json(res, 201, { ok: true, status: 'pending' });
    }

    if (action === 'respond-contact-request' && req.method === 'POST') {
      const fromId = cleanText(req.body?.fromId, 64);
      const decision = cleanText(req.body?.decision, 16);
      if (!/^[0-9a-f-]{36}$/i.test(fromId) || !['accept', 'decline'].includes(decision)) return json(res, 400, { error: 'Solicitud o decisión no válida.' });
      const requestPath = 'community/contact-requests/' + fromId + '--' + member.id + '.json';
      const requestRecord = await readPath(requestPath);
      if (!requestRecord || requestRecord.value.status !== 'pending' || requestRecord.value.toId !== member.id) return json(res, 404, { error: 'La solicitud ya no está disponible.' });
      const sender = await readPath('community/members/' + fromId + '.json');
      if (!sender || sender.value.status !== 'active' ||
          (Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(fromId)) ||
          (Array.isArray(sender.value.blockedMemberIds) && sender.value.blockedMemberIds.includes(member.id))) return json(res, 403, { error: 'Esta solicitud ya no puede aceptarse.' });
      if (decision === 'accept') {
        const connectionPath = 'community/connections/' + [member.id, fromId].sort().join('--') + '.json';
        await write(connectionPath, { memberIds: [member.id, fromId].sort(), status: 'accepted', acceptedAt: new Date().toISOString() });
      }
      requestRecord.value.status = decision === 'accept' ? 'accepted' : 'declined';
      requestRecord.value.respondedAt = new Date().toISOString();
      await write(requestRecord.blob.pathname, requestRecord.value);
      return json(res, 200, { ok: true, status: requestRecord.value.status });
    }

    if (action === 'inbox' && req.method === 'GET') {
      const found = await list({ prefix: 'community/messages/', limit: 1000 });
      const all = (await Promise.all(found.blobs.map(readBlob))).filter(m => !m.hidden && (m.fromId === member.id || m.toId === member.id));
      const blocked = new Set(Array.isArray(member.blockedMemberIds) ? member.blockedMemberIds : []);
      const counterpartIds = [...new Set(all.map(m => m.fromId === member.id ? m.toId : m.fromId))];
      const connectedIds = new Set((await Promise.all(counterpartIds.map(async id => {
        const connection = await readPath('community/connections/' + [member.id, id].sort().join('--') + '.json');
        return connection?.value.status === 'accepted' ? id : null;
      }))).filter(Boolean));
      const memberRecords = await list({ prefix: 'community/members/', limit: MAX_MEMBERS });
      const activeMembers = await Promise.all(memberRecords.blobs.map(readBlob));
      const memberById = new Map(activeMembers.map(item => [item.id, item]));
      const unavailable = new Set(counterpartIds.filter(id => {
        const other = memberById.get(id);
        return !other || other.status !== 'active' || (Array.isArray(other.blockedMemberIds) && other.blockedMemberIds.includes(member.id));
      }));
      const threads = new Map();
      for (const message of all) {
        const otherId = message.fromId === member.id ? message.toId : message.fromId;
        if (blocked.has(otherId) || unavailable.has(otherId) || !connectedIds.has(otherId)) continue;
        const current = threads.get(otherId) || { memberId: otherId, alias: message.fromId === member.id ? message.toAlias : message.fromAlias, messages: [] };
        current.messages.push({ id: message.id, fromId: message.fromId, toId: message.toId, body: message.body, createdAt: message.createdAt });
        threads.set(otherId, current);
      }
      const result = [...threads.values()].map(thread => ({ ...thread, messages: thread.messages.sort((a,b) => a.createdAt.localeCompare(b.createdAt)).slice(-50) })).sort((a,b) => (b.messages[b.messages.length - 1]?.createdAt || '').localeCompare(a.messages[a.messages.length - 1]?.createdAt || ''));
      return json(res, 200, { threads: result });
    }

    if (action === 'message' && req.method === 'POST') {
      const toId=cleanText(req.body?.toId,64);
      const body=cleanText(req.body?.body,1200);
      if (!/^[0-9a-f-]{36}$/i.test(toId)||toId===member.id||body.length<1) return json(res,400,{error:'Destinatario o mensaje no válido.'});
      const target=await readPath('community/members/'+toId+'.json');
      if (!target||target.value.status!=='active') return json(res,404,{error:'Esta persona no está disponible.'});
      const blocked=new Set(Array.isArray(member.blockedMemberIds)?member.blockedMemberIds:[]);
      const connection=await readPath('community/connections/'+[member.id,toId].sort().join('--')+'.json');
      if(!connection||connection.value.status!=='accepted') return json(res,403,{error:'Antes de enviar mensajes, la otra persona debe aceptar tu solicitud de contacto.'});
      if(blocked.has(toId)||(Array.isArray(target.value.blockedMemberIds)&&target.value.blockedMemberIds.includes(member.id))) return json(res,403,{error:'No puedes enviar mensajes a esta persona.'});
      const msg={id:randomUUID(),fromId:member.id,toId,fromAlias:member.alias,toAlias:target.value.alias,body,createdAt:new Date().toISOString()};
      await write('community/messages/'+msg.id+'.json',msg);
      return json(res,201,{ok:true,message:{id:msg.id,fromId:msg.fromId,toId:msg.toId,body:msg.body,createdAt:msg.createdAt}});
    }

    if (action === 'post' && req.method === 'POST') {
      const body = cleanText(req.body?.body, MAX_POST);
      const category = cleanText(req.body?.category, 32);
      const groupId = cleanText(req.body?.groupId, 64);
      if (groupId) {
        const groupRecord = await readGroup(groupId);
        const membership = await readGroupMembership(groupId);
        if (!groupRecord || groupRecord.value.status !== 'active' || !membership || membership.value.status !== 'active') return json(res, 403, { error: 'Debes pertenecer a la comunidad para publicar allí.' });
      }
      const mime = cleanText(req.body?.mime, 40);
      const encoded = cleanText(req.body?.data, 2_200_000);
      if ((!body || body.length < 2) && !encoded || !CATEGORIES.has(category)) {
        return json(res, 400, { error: 'Escribe al menos dos caracteres o añade una imagen y selecciona una categoría.' });
      }
      let mediaId = null;
      if (encoded) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return json(res, 400, { error: 'Formato de imagen no válido.' });
        const bytes = Buffer.from(encoded, 'base64');
        if (!bytes.length || bytes.length > 1_500_000) return json(res, 413, { error: 'La imagen debe pesar como máximo 1,5 MB.' });
        mediaId = randomUUID();
        await storeMedia('community/media/' + mediaId, bytes, mime, false);
      }
      const post = { id: randomUUID(), authorId: member.id, authorAlias: member.alias, category, body, mediaId, groupId: groupId || null, createdAt: new Date().toISOString() };
      try {
        await write('community/posts/' + post.id + '.json', post);
      } catch (error) {
        if (mediaId) {
          await deleteMedia('community/media/' + mediaId).catch(() => {});
        }
        throw error;
      }
      return json(res, 201, { ok: true, post });
    }

    if (action === 'post-update' && req.method === 'PATCH') {
      const postId = cleanText(req.body?.postId, 64);
      if (!/^[0-9a-f-]{36}$/i.test(postId)) return json(res, 400, { error: 'Publicación no válida.' });
      const record = await readPath('community/posts/' + postId + '.json');
      if (!record || record.value.hidden) return json(res, 404, { error: 'Publicación no encontrada.' });
      if (record.value.authorId !== member.id) return json(res, 403, { error: 'Solo quien publicó este contenido puede editarlo.' });

      const body = cleanText(req.body?.body, MAX_POST);
      const category = cleanText(req.body?.category, 32);
      if (!CATEGORIES.has(category)) return json(res, 400, { error: 'Selecciona una categoría válida.' });
      const removeMedia = req.body?.removeMedia === true;
      const mime = cleanText(req.body?.mime, 40);
      const encoded = cleanText(req.body?.data, 2_200_000);
      if (!body && (!record.value.mediaId || removeMedia) && !encoded) return json(res, 400, { error: 'La publicación debe conservar texto o una imagen.' });
      if (removeMedia && encoded) return json(res, 400, { error: 'Elige quitar o reemplazar la imagen, no ambas acciones.' });

      const previousMediaId = record.value.mediaId || null;
      let replacementMediaId = null;
      if (encoded) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return json(res, 400, { error: 'Formato de imagen no válido.' });
        const bytes = Buffer.from(encoded, 'base64');
        if (!bytes.length || bytes.length > 1_500_000) return json(res, 413, { error: 'La imagen debe pesar como máximo 1,5 MB.' });
        replacementMediaId = randomUUID();
        await storeMedia('community/media/' + replacementMediaId, bytes, mime, false);
      }
      const updated = {
        ...record.value,
        body,
        category,
        mediaId: replacementMediaId || (removeMedia ? null : previousMediaId),
        editedAt: new Date().toISOString()
      };
      try {
        await write(record.blob.pathname, updated);
      } catch (error) {
        if (replacementMediaId) await deleteMedia('community/media/' + replacementMediaId).catch(() => {});
        throw error;
      }
      if (previousMediaId && (removeMedia || replacementMediaId)) await deleteMedia('community/media/' + previousMediaId).catch(() => {});
      return json(res, 200, { ok: true, post: { ...updated } });
    }

    if (action === 'post-delete' && req.method === 'POST') {
      const postId = cleanText(req.body?.postId, 64);
      if (!/^[0-9a-f-]{36}$/i.test(postId)) return json(res, 400, { error: 'Publicación no válida.' });
      const record = await readPath('community/posts/' + postId + '.json');
      if (!record || record.value.hidden) return json(res, 404, { error: 'Publicación no encontrada.' });
      if (record.value.authorId !== member.id) return json(res, 403, { error: 'Solo quien publicó este contenido puede eliminarlo.' });

      const [comments, reactions] = await Promise.all([
        listAll('community/comments/' + postId + '/'),
        listAll('community/reactions/' + postId + '/')
      ]);
      await Promise.all([
        ...comments.map(blob => del(blob.url)),
        ...reactions.map(blob => del(blob.url))
      ]);
      await del(record.blob.url);
      if (record.value.mediaId) await deleteMedia('community/media/' + record.value.mediaId).catch(() => {});
      return json(res, 200, { ok: true, deleted: postId, removedComments: comments.length, removedReactions: reactions.length });
    }

    if (action === 'comment' && req.method === 'POST') {
      const postId = cleanText(req.body?.postId, 64);
      const body = cleanText(req.body?.body, 600);
      if (!postId || body.length < 2) return json(res, 400, { error: 'Escribe un comentario válido.' });
      const post = await readPath('community/posts/' + postId + '.json');
      if (!post || post.value.hidden || !(await canViewPost(post.value))) return json(res, 404, { error: 'Publicación no encontrada.' });
      const author = await readPath('community/members/' + post.value.authorId + '.json');
      const blocked = Array.isArray(member.blockedMemberIds) && member.blockedMemberIds.includes(post.value.authorId);
      const blockedByAuthor = Array.isArray(author?.value?.blockedMemberIds) && author.value.blockedMemberIds.includes(member.id);
      if (!author || author.value.status !== 'active' || blocked || blockedByAuthor) return json(res, 404, { error: 'Publicación no disponible.' });
      const comment = { id: randomUUID(), postId, authorId: member.id, authorAlias: member.alias, body, createdAt: new Date().toISOString() };
      await write('community/comments/' + postId + '/' + comment.id + '.json', comment);
      return json(res, 201, { ok: true, comment });
    }

    return json(res, 405, { error: 'Acción o método no permitido.' });
  } catch (error) {
    console.error('Community API failed:', error instanceof Error ? error.message : 'unknown error');
    return json(res, 500, { error: 'No se pudo completar la operación. Inténtalo nuevamente.' });
  }
}
