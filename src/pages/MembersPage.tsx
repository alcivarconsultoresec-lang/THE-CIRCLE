import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, ImagePlus, LockKeyhole, LogOut, MessageCircle, Send, ShieldCheck, UserRound, Users } from 'lucide-react';

type Member = { id: string; alias: string; bio: string; city: string; interests: string[]; hasAvatar: boolean };
type Comment = { id: string; authorAlias: string; body: string; createdAt: string };
type Post = { id: string; authorAlias: string; category: string; body: string; createdAt: string; comments: Comment[] };
type MemberSummary = { id: string; alias: string; bio: string; city: string; interests: string[]; hasAvatar: boolean };
type BlockedSummary = { id: string; alias: string; city: string };

const categories = [
  ['deseo', 'Deseo y preferencias'], ['fantasias', 'Fantasías'],
  ['exploracion', 'Exploración sexual'], ['fetichismos', 'Fetichismos'],
  ['bdsm', 'BDSM y shibari'], ['swinging', 'Swinging y parejas'],
  ['nudismo', 'Nudismo y naturismo'], ['experiencias', 'Experiencias'],
  ['preguntas', 'Preguntas sin tabú'], ['conversacion', 'Conversación libre'],
  ['cultura', 'Cultura y conocimiento']
];
const panel: React.CSSProperties = { background: '#fff', border: '1px solid #e7e2d9', borderRadius: 18, padding: 24 };
const field: React.CSSProperties = { width: '100%', padding: '12px 14px', border: '1px solid #d8d2c8', borderRadius: 10, background: '#fff', color: '#252525', font: 'inherit', boxSizing: 'border-box' };
const button: React.CSSProperties = { border: 0, borderRadius: 999, padding: '12px 18px', background: '#263e78', color: '#fff', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 };

async function api(action: string, method = 'GET', body?: unknown) {
  const response = await fetch('/api/community?action=' + action, {
    method, credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'No se pudo completar la operación.');
  return data;
}
function dateLabel(value: string) {
  return new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export function MembersPage() {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [invite, setInvite] = useState(() => new URLSearchParams(window.location.search).get('invite') || '');
  const [alias, setAlias] = useState('');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [bio, setBio] = useState('');
  const [city, setCity] = useState('');
  const [interests, setInterests] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [directory, setDirectory] = useState<MemberSummary[]>([]);
  const [blockedMembers, setBlockedMembers] = useState<BlockedSummary[]>([]);
  const [category, setCategory] = useState('deseo');
  const [feedFilter, setFeedFilter] = useState('todas');
  const visiblePosts = feedFilter === 'todas' ? posts : posts.filter(post => post.category === feedFilter);
  const [draft, setDraft] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [avatarVersion, setAvatarVersion] = useState(0);

  async function refresh() {
    const result = await api('me');
    setMember(result.member);
    setAlias(result.member.alias);
    setBio(result.member.bio || '');
    setCity(result.member.city || '');
    setInterests((result.member.interests || []).join(', '));
    const [feed, people, blocked] = await Promise.all([api('feed'), api('members'), api('blocked')]);
    setPosts(feed.posts || []);
    setDirectory(people.members || []);
    setBlockedMembers(blocked.members || []);
  }
  useEffect(() => {
    let active = true;
    api('me').then(async result => {
      if (!active) return;
      setMember(result.member);
      setAlias(result.member.alias);
      setBio(result.member.bio || '');
      setCity(result.member.city || '');
      setInterests((result.member.interests || []).join(', '));
      const [feed, people, blocked] = await Promise.all([api('feed'), api('members'), api('blocked')]);
      if (active) { setPosts(feed.posts || []); setDirectory(people.members || []); setBlockedMembers(blocked.members || []); }
    }).catch(() => {}).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function claim(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      await api('claim', 'POST', { token: invite.trim(), alias: alias.trim(), adult: adultConfirmed, rules: rulesAccepted });
      await refresh();
      window.history.replaceState({}, '', window.location.pathname);
      setNotice('Tu acceso está activo. Bienvenido/a a THE CIRCLE.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo activar el acceso.'); }
    finally { setBusy(false); }
  }
  async function saveProfile(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      const result = await api('profile', 'PATCH', { alias, bio, city, interests: interests.split(',').map(x => x.trim()).filter(Boolean) });
      setMember(result.member); setNotice('Perfil actualizado.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo guardar el perfil.'); }
    finally { setBusy(false); }
  }
  async function uploadAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    if (file.size > 1_500_000) { setError('La imagen debe pesar como máximo 1,5 MB.'); return; }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Usa una imagen JPG, PNG o WebP.'); return; }
    setBusy(true); setError('');
    try {
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
        reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
        reader.readAsDataURL(file);
      });
      await api('avatar', 'POST', { mime: file.type, data });
      setAvatarVersion(Date.now()); setNotice('Imagen de perfil actualizada.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo subir la imagen.'); }
    finally { setBusy(false); event.target.value = ''; }
  }
  async function publish(event: FormEvent) {
    event.preventDefault(); if (!draft.trim()) return;
    setBusy(true); setError('');
    try { await api('post', 'POST', { category, body: draft }); setDraft(''); const feed = await api('feed'); setPosts(feed.posts || []); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo publicar.'); }
    finally { setBusy(false); }
  }
  async function comment(postId: string) {
    const body = (commentDrafts[postId] || '').trim(); if (!body) return;
    setBusy(true); setError('');
    try { await api('comment', 'POST', { postId, body }); setCommentDrafts(old => ({ ...old, [postId]: '' })); const feed = await api('feed'); setPosts(feed.posts || []); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo comentar.'); }
    finally { setBusy(false); }
  }
  async function reportContent(type: 'post' | 'comment', id: string, parentId = '') {
    const reason = window.prompt('Motivo de la denuncia (respeto, privacidad, consentimiento u otro):');
    if (!reason || reason.trim().length < 3) return;
    setBusy(true); setError('');
    try { await api('report', 'POST', { type, id, parentId, reason }); setNotice('Denuncia enviada al equipo de moderación.'); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo enviar la denuncia.'); }
    finally { setBusy(false); }
  }
  async function blockMember(memberId: string) {
    if (!window.confirm('¿Bloquear a esta persona? Sus publicaciones y comentarios dejarán de aparecer para ti y los tuyos para ella.')) return;
    setBusy(true); setError('');
    try { await api('block', 'POST', { memberId }); await refresh(); setNotice('La persona fue bloqueada.'); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo bloquear a la persona.'); }
    finally { setBusy(false); }
  }
  async function unblockMember(memberId: string) {
    setBusy(true); setError('');
    try { await api('unblock', 'POST', { memberId }); await refresh(); setNotice('La persona fue desbloqueada.'); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo desbloquear a la persona.'); }
    finally { setBusy(false); }
  }
  async function logout() {
    await api('logout', 'POST'); setMember(null); setPosts([]); setNotice('Sesión cerrada.');
  }

  return (
    <main style={{ background: '#f5f2ec', minHeight: '75vh', padding: 'clamp(32px, 6vw, 76px) 0 90px', color: '#242424' }}>
      <div style={{ width: 'min(1120px, calc(100% - 40px))', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 30 }}>
          <div>
            <div style={{ color: '#52699b', fontSize: 11, letterSpacing: '.18em', textTransform: 'uppercase' }}>THE CIRCLE · deseo, placer y exploración</div>
            <h1 style={{ fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: 'clamp(34px, 5vw, 54px)', margin: '12px 0 6px' }}>Donde el deseo tiene espacio.</h1>
            <p style={{ margin: 0, color: '#6f6b64' }}>Sexualidad, placer, fantasías, curiosidad y experiencias. Participa sin vergüenza; explora sin prejuicios.</p>
          </div>
          {member && <button onClick={logout} style={{ ...button, background: 'transparent', color: '#303b58', border: '1px solid #bfc4ce' }}><LogOut size={15}/> Cerrar sesión</button>}
        </div>

        {error && <div role="alert" style={{ ...panel, borderColor: '#d9aaa3', color: '#8a342c', marginBottom: 18 }}>{error}</div>}
        {notice && <div role="status" style={{ ...panel, borderColor: '#b8c9b7', color: '#315c3b', marginBottom: 18 }}>{notice}</div>}

        {loading ? <div style={panel}>Comprobando acceso privado…</div> : !member ? (
          <div style={{ ...panel, maxWidth: 560, margin: '28px auto' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', color: '#52699b' }}><LockKeyhole size={19}/><span style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase' }}>Acceso por invitación</span></div>
            <h2 style={{ font: '400 30px Georgia, serif', margin: '18px 0 10px' }}>Tu lugar comienza aquí.</h2>
            <p style={{ color: '#6f6b64', lineHeight: 1.65 }}>Introduce el código de invitación que recibiste y elige un alias. La comunidad no publica tu correo ni tu teléfono.</p>
            <form onSubmit={claim} style={{ display: 'grid', gap: 13, marginTop: 22 }}>
              <label style={{ fontSize: 13 }}>Código de invitación<input required value={invite} onChange={e => setInvite(e.target.value)} style={{ ...field, marginTop: 6 }} autoComplete="one-time-code"/></label>
              <label style={{ fontSize: 13 }}>Alias para la comunidad<input required minLength={2} maxLength={48} value={alias} onChange={e => setAlias(e.target.value)} style={{ ...field, marginTop: 6 }} placeholder="Cómo quieres que te vean"/></label>
              <label style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 12, lineHeight: 1.5, color: '#5f5a52' }}><input type="checkbox" required checked={adultConfirmed} onChange={e => setAdultConfirmed(e.target.checked)} style={{ width: 16, marginTop: 2 }}/> Confirmo que tengo 18 años o más.</label>
              <label style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 12, lineHeight: 1.5, color: '#5f5a52' }}><input type="checkbox" required checked={rulesAccepted} onChange={e => setRulesAccepted(e.target.checked)} style={{ width: 16, marginTop: 2 }}/> Acepto las reglas de privacidad, respeto, consentimiento y convivencia de THE CIRCLE.</label>
              <button disabled={busy} style={{ ...button, justifyContent: 'center', opacity: busy ? .6 : 1 }}>{busy ? 'Activando…' : 'Activar mi acceso'} <ArrowRight size={16}/></button>
            </form>
            <p style={{ fontSize: 12, color: '#817c73', marginTop: 18 }}>Solo personas mayores de 18 años con invitación. Los códigos vencen a los 14 días y se utilizan una sola vez.</p>
          </div>
        ) : (
          <div className="circle-member-layout">
            <aside style={{ display: 'grid', gap: 18 }}>
              <section style={panel}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
                  {member.hasAvatar ? <img src={'/api/community?action=avatar&v=' + avatarVersion} alt="Imagen de perfil" style={{ width: 62, height: 62, objectFit: 'cover', borderRadius: '50%' }}/> : <div style={{ width: 62, height: 62, borderRadius: '50%', background: '#e8e5de', display: 'grid', placeItems: 'center', color: '#52699b' }}><UserRound size={25}/></div>}
                  <div><div style={{ font: '400 23px Georgia, serif' }}>{member.alias}</div><div style={{ fontSize: 12, color: '#77736b' }}>Miembro de THE CIRCLE</div></div>
                </div>
                <form onSubmit={saveProfile} style={{ display: 'grid', gap: 12 }}>
                  <label style={{ fontSize: 13 }}>Alias<input value={alias} onChange={e => setAlias(e.target.value)} maxLength={48} style={{ ...field, marginTop: 5 }}/></label>
                  <label style={{ fontSize: 13 }}>Presentación<textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={280} rows={3} style={{ ...field, marginTop: 5, resize: 'vertical' }} placeholder="Cuéntale algo a la comunidad…"/></label>
                  <label style={{ fontSize: 13 }}>Ciudad (opcional)<input value={city} onChange={e => setCity(e.target.value)} maxLength={80} style={{ ...field, marginTop: 5 }}/></label>
                  <label style={{ fontSize: 13 }}>Intereses separados por comas<input value={interests} onChange={e => setInterests(e.target.value)} style={{ ...field, marginTop: 5 }} placeholder="Arte, conversación, viajes…"/></label>
                  <button disabled={busy} style={{ ...button, justifyContent: 'center' }}>Guardar perfil</button>
                </form>
                <label style={{ display: 'flex', gap: 9, alignItems: 'center', marginTop: 16, fontSize: 13, color: '#52699b', cursor: 'pointer' }}><ImagePlus size={17}/> Añadir o cambiar imagen<input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadAvatar} style={{ display: 'none' }}/></label>
                <p style={{ fontSize: 11, color: '#817c73', lineHeight: 1.5, marginBottom: 0 }}>Imagen opcional: puede ser una foto personal, una ilustración u otra imagen que te represente. Máximo 1,5 MB.</p>
              </section>
              <section style={{ ...panel, background: '#263e78', color: '#fff', border: 0 }}>
                <ShieldCheck size={22}/>
                <h3 style={{ font: '400 23px Georgia, serif', margin: '12px 0 8px' }}>Privacidad y convivencia</h3>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: '#e2e7f1', margin: 0 }}>Tu perfil y publicaciones solo están disponibles tras iniciar sesión. No mostramos correos, teléfonos ni un directorio público. Respeto y consentimiento son condiciones de participación.</p>
              </section>
              <section style={panel}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#52699b' }}><Users size={18}/><span style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase' }}>Personas de la comunidad</span></div>
                <h3 style={{ font: '400 23px Georgia, serif', margin: '12px 0 6px' }}>Conoce a otros miembros</h3>
                <p style={{ color: '#77736b', fontSize: 12, lineHeight: 1.5 }}>Solo se muestran los datos que cada persona decide compartir. No aparecen correos ni teléfonos.</p>
                <div style={{ display: 'grid', gap: 12 }}>
                  {directory.map(person => <div key={person.id} style={{ display: 'flex', gap: 11, alignItems: 'flex-start', borderTop: '1px solid #eee9e1', paddingTop: 12 }}>
                    {person.hasAvatar ? <img src={'/api/community?action=avatar&memberId='+person.id} alt="" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}/> : <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#e8e5de', display: 'grid', placeItems: 'center', flexShrink: 0 }}><UserRound size={18}/></div>}
                    <div style={{ minWidth: 0 }}><strong style={{ color: '#303b58' }}>{person.alias}</strong>{person.city && <div style={{ color: '#77736b', fontSize: 11 }}>{person.city}</div>}{person.bio && <p style={{ margin: '4px 0', fontSize: 12, lineHeight: 1.5 }}>{person.bio}</p>}{person.interests.length>0 && <div style={{ color: '#52699b', fontSize: 11 }}>{person.interests.join(' · ')}</div>}<button type="button" disabled={busy} onClick={() => blockMember(person.id)} style={{ ...button, marginTop: 7, padding: '6px 11px', fontSize: 11, background: 'transparent', color: '#8a342c', border: '1px solid #d9aaa3' }}>Bloquear</button></div>
                  </div>)}
                  {directory.length===0 && <p style={{ color: '#77736b', fontSize: 13 }}>Aún no hay perfiles compartidos.</p>}
                </div>
                {blockedMembers.length>0 && <div style={{ borderTop: '1px solid #eee9e1', marginTop: 16, paddingTop: 12 }}>
                  <strong style={{ fontSize: 12 }}>Personas bloqueadas</strong>
                  {blockedMembers.map(person => <div key={person.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center', marginTop: 8, fontSize: 12 }}><span>{person.alias}{person.city ? ' · '+person.city : ''}</span><button type="button" disabled={busy} onClick={() => unblockMember(person.id)} style={{ ...button, padding: '6px 10px', fontSize: 11 }}>Desbloquear</button></div>)}
                </div>}
              </section>
            </aside>

            <section style={{ display: 'grid', gap: 18 }}>
              <form onSubmit={publish} style={panel}>
                <div style={{ display: 'flex', gap: 9, alignItems: 'center', color: '#52699b', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase' }}><Users size={17}/> Conversaciones de la comunidad</div>
                <h2 style={{ font: '400 27px Georgia, serif', margin: '12px 0 16px' }}>¿Qué te gustaría compartir?</h2>
                <select value={category} onChange={e => setCategory(e.target.value)} style={{ ...field, marginBottom: 10 }}>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
                <textarea value={draft} onChange={e => setDraft(e.target.value)} rows={4} maxLength={2400} placeholder="Comparte una preferencia, una fantasía, una experiencia o algo que te dé curiosidad…" style={{ ...field, resize: 'vertical' }}/>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 12 }}><span style={{ fontSize: 11, color: '#817c73' }}>{draft.length}/2400</span><button disabled={busy || !draft.trim()} style={{ ...button, opacity: busy || !draft.trim() ? .55 : 1 }}>Publicar <Send size={15}/></button></div>
              </form>

              {posts.length === 0 && <div style={{ ...panel, textAlign: 'center', padding: 42 }}><MessageCircle size={28} color="#52699b"/><h3 style={{ font: '400 24px Georgia, serif' }}>Aquí empieza la conversación.</h3><p style={{ color: '#77736b', fontSize: 14 }}>Todavía no hay publicaciones. Rompe el hielo: comparte qué te interesa explorar o plantea una pregunta.</p></div>}
              {posts.length > 0 && <nav aria-label="Filtrar conversaciones" style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '2px 0 8px' }}>
                {[['todas', 'Todo'], ...categories].map(([value, label]) => <button key={value} type="button" onClick={() => setFeedFilter(value)} style={{ ...button, flexShrink: 0, padding: '8px 13px', fontSize: 12, background: feedFilter === value ? '#263e78' : '#fff', color: feedFilter === value ? '#fff' : '#52699b', border: '1px solid #cbd1df' }}>{label}</button>)}
              </nav>}
              {posts.length > 0 && visiblePosts.length === 0 && <div style={{ ...panel, textAlign: 'center' }}>Todavía no hay publicaciones en esta categoría. Puedes iniciar la conversación.</div>}
              {visiblePosts.map(post => <article key={post.id} style={panel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#77736b' }}><strong style={{ color: '#303b58' }}>{post.authorAlias}</strong><span>{dateLabel(post.createdAt)}</span></div>
                <div style={{ display: 'inline-block', margin: '12px 0', padding: '5px 9px', borderRadius: 999, background: '#edf0f6', color: '#52699b', fontSize: 11 }}>{categories.find(x => x[0] === post.category)?.[1] || post.category}</div>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7, margin: '0 0 10px' }}>{post.body}</p>
                <div style={{ textAlign: 'right', marginBottom: 12 }}><button type="button" onClick={() => reportContent('post', post.id)} style={{ border: 0, background: 'transparent', color: '#77736b', fontSize: 11, cursor: 'pointer' }}>Denunciar publicación</button></div>
                <div style={{ borderTop: '1px solid #eee9e1', paddingTop: 14, display: 'grid', gap: 12 }}>
                  {post.comments.map(item => <div key={item.id} style={{ fontSize: 13, lineHeight: 1.55, display: 'flex', justifyContent: 'space-between', gap: 10 }}><span><strong style={{ color: '#303b58' }}>{item.authorAlias}</strong> · {item.body}</span><button type="button" onClick={() => reportContent('comment', item.id, post.id)} style={{ border: 0, background: 'transparent', color: '#77736b', fontSize: 10, cursor: 'pointer', flexShrink: 0 }}>Denunciar</button></div>)}
                  <div style={{ display: 'flex', gap: 8 }}><input value={commentDrafts[post.id] || ''} onChange={e => setCommentDrafts(old => ({ ...old, [post.id]: e.target.value }))} maxLength={600} placeholder="Escribe un comentario…" style={field}/><button type="button" onClick={() => comment(post.id)} disabled={busy || !(commentDrafts[post.id] || '').trim()} aria-label="Enviar comentario" style={{ ...button, padding: '10px 13px' }}><Send size={15}/></button></div>
                </div>
              </article>)}
            </section>
          </div>
        )}
        <div style={{ marginTop: 28, textAlign: 'center', color: '#8a857c', fontSize: 11 }}>THE CIRCLE · +18 · Privado · Consentimiento · Respeto</div>
      </div>
    </main>
  );
}
