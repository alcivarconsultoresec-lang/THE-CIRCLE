import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Heart, Home, ImagePlus, LogOut, MessageCircle, Search, Send, ShieldCheck, UserRound, Users, Camera, Mail, X, Pencil, Trash2, Check, Ban } from 'lucide-react';

type Member = { id: string; alias: string; bio: string; city: string; interests: string[]; desires?:string; boundaries?:string; showDesires?:boolean; showBoundaries?:boolean; hasAvatar: boolean };
type Comment = { id: string; authorAlias: string; body: string; createdAt: string };
type Post = { id: string; authorId?: string; authorAlias: string; category: string; body: string; mediaId?: string|null; createdAt: string; comments: Comment[]; reactionCount?: number; reactedByMe?: boolean };
type MemberSummary = { id: string; alias: string; bio: string; city: string; interests: string[]; desires?:string; boundaries?:string; hasAvatar: boolean };
type Story = { id:string; authorId:string; authorAlias:string; body:string; mediaId:string|null; createdAt:string; expiresAt:number };
type Thread = { memberId:string; alias:string; messages:{id:string;fromId:string;toId:string;body:string;createdAt:string}[] };
type BlockedSummary = { id: string; alias: string; city: string };

const categories = [
  ['deseo', 'Deseo y preferencias'], ['fantasias', 'Fantasías'],
  ['exploracion', 'Exploración sexual'], ['fetichismos', 'Fetichismos'],
  ['bdsm', 'BDSM y shibari'], ['swinging', 'Swinging y parejas'],
  ['nudismo', 'Nudismo y naturismo'], ['experiencias', 'Experiencias'],
  ['preguntas', 'Preguntas sin tabú'], ['conversacion', 'Conversación libre'],
  ['cultura', 'Cultura y conocimiento']
];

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
  const location = useLocation();
  const navigate = useNavigate();
  const currentSection = location.pathname.split('/').filter(Boolean).at(-1) || 'comunidad';
  const publicProfileId = location.pathname.startsWith('/miembros/persona/') ? location.pathname.slice('/miembros/persona/'.length).split('/')[0] : '';
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newAlias, setNewAlias] = useState('');

  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [alias, setAlias] = useState('');
  const [bio, setBio] = useState('');
  const [city, setCity] = useState('');
  const [interests, setInterests] = useState('');
  const [desires,setDesires]=useState('');
  const [boundaries,setBoundaries]=useState('');
  const [showDesires,setShowDesires]=useState(false);
  const [showBoundaries,setShowBoundaries]=useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [stories,setStories]=useState<Story[]>([]);
  const [threads,setThreads]=useState<Thread[]>([]);
  const [selectedRecipient,setSelectedRecipient]=useState('');
  const [messageDraft,setMessageDraft]=useState('');
  const [postImage,setPostImage]=useState<{mime:string;data:string}|null>(null);
  const [storyDraft,setStoryDraft]=useState('');
  const [storyImage,setStoryImage]=useState<{mime:string;data:string}|null>(null);
  const [directory, setDirectory] = useState<MemberSummary[]>([]);
  const [publicProfile, setPublicProfile] = useState<MemberSummary | null>(null);
  const [publicProfileLoading, setPublicProfileLoading] = useState(false);
  const [blockedMembers, setBlockedMembers] = useState<BlockedSummary[]>([]);
  const [category, setCategory] = useState('deseo');
  const [feedFilter, setFeedFilter] = useState('todas');
  const visiblePosts = feedFilter === 'todas' ? posts : posts.filter(post => post.category === feedFilter);
  const [draft, setDraft] = useState('');
  const [editingPostId, setEditingPostId] = useState('');
  const [editingDraft, setEditingDraft] = useState('');
  const [editingCategory, setEditingCategory] = useState('deseo');
  const [removeEditingImage, setRemoveEditingImage] = useState(false);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [avatarVersion, setAvatarVersion] = useState(0);
  const [avatarDraft, setAvatarDraft] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [partnerType, setPartnerType] = useState('Marca o tienda para adultos');
  const [partnerContact, setPartnerContact] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerMessage, setPartnerMessage] = useState('');
  const [partnerSent, setPartnerSent] = useState(false);

  async function refresh() {
    const result = await api('me');
    setMember(result.member);
    setAlias(result.member.alias);
    setBio(result.member.bio || '');
    setCity(result.member.city || '');
    setInterests((result.member.interests || []).join(', ')); setDesires(result.member.desires||''); setBoundaries(result.member.boundaries||''); setShowDesires(Boolean(result.member.showDesires)); setShowBoundaries(Boolean(result.member.showBoundaries));
    const [feed, people, blocked, storyResult, inbox] = await Promise.all([api('feed'), api('members'), api('blocked'), api('stories'), api('inbox')]);
    setPosts(feed.posts || []); setDirectory(people.members || []); setBlockedMembers(blocked.members || []); setStories(storyResult.stories||[]); setThreads(inbox.threads||[]);
  }
  useEffect(() => {
    let active = true;
    api('me').then(async result => {
      if (!active) return;
      setMember(result.member);
      setAlias(result.member.alias);
      setBio(result.member.bio || '');
      setCity(result.member.city || '');
      setInterests((result.member.interests || []).join(', ')); setDesires(result.member.desires||''); setBoundaries(result.member.boundaries||''); setShowDesires(Boolean(result.member.showDesires)); setShowBoundaries(Boolean(result.member.showBoundaries));
      const [feed, people, blocked, storyResult, inbox] = await Promise.all([api('feed'), api('members'), api('blocked'), api('stories'), api('inbox')]);
      if (active) { setPosts(feed.posts || []); setDirectory(people.members || []); setBlockedMembers(blocked.members || []); setStories(storyResult.stories||[]); setThreads(inbox.threads||[]); }
    }).catch(() => {}).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (member && (location.pathname === '/' || location.pathname === '/miembros')) navigate('/miembros/comunidad', { replace: true });
  }, [member, location.pathname, navigate]);

  useEffect(() => {
    if (!member || !publicProfileId) { setPublicProfile(null); return; }
    let active = true;
    setPublicProfileLoading(true); setPublicProfile(null);
    fetch('/api/community?action=member-profile&id=' + encodeURIComponent(publicProfileId), { credentials: 'same-origin', cache: 'no-store' })
      .then(async response => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Este perfil no está disponible.'); return data.profile as MemberSummary; })
      .then(profile => { if (active) setPublicProfile(profile); })
      .catch(err => { if (active) { setPublicProfile(null); setError(err instanceof Error ? err.message : 'No se pudo cargar el perfil.'); } })
      .finally(() => { if (active) setPublicProfileLoading(false); });
    return () => { active = false; };
  }, [member?.id, publicProfileId]);

  async function submitAuth(event: FormEvent) {
    event.preventDefault();
    if (!adultConfirmed) { setError('Confirma que tienes 18 años o más para continuar.'); return; }
    setError(''); setNotice(''); setBusy(true);
    try {
      await api(authMode, 'POST', authMode === 'register'
        ? { email, password, alias: newAlias, adultConfirmed: true }
        : { email, password });
      await refresh();
      setPassword('');
      setNotice(authMode === 'register' ? 'Tu cuenta está creada. Bienvenido/a a THE CIRCLE.' : 'Has iniciado sesión.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo completar el acceso.');
    } finally { setBusy(false); }
  }
  async function saveProfile(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      const result = await api('profile', 'PATCH', { alias, bio, city, interests: interests.split(',').map(x => x.trim()).filter(Boolean), desires, boundaries, showDesires, showBoundaries });
      setMember(result.member); setNotice('Perfil actualizado.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo guardar el perfil.'); }
    finally { setBusy(false); }
  }
  async function selectAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; event.target.value = '';
    if (!file) return;
    if (file.size > 8_000_000) { setError('La imagen original debe pesar menos de 8 MB.'); return; }
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) { setError('Usa una imagen JPG, PNG o WebP.'); return; }
    try {
      const preview = await new Promise<string>((resolve,reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('No se pudo abrir la imagen seleccionada.'));
        reader.readAsDataURL(file);
      });
      setAvatarDraft(file); setAvatarPreview(preview); setError('');
      setNotice('Foto seleccionada. Guardando automáticamente…');
      void saveAvatar(file);
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo preparar la imagen.'); }
  }
  async function optimizeAvatar(file: File) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('No se pudo preparar la imagen.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    let blob: Blob | null = null;
    for (const quality of [0.88,0.8,0.72,0.64,0.56]) {
      blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve,'image/jpeg',quality));
      if (blob && blob.size <= 1_450_000) break;
    }
    if (!blob || blob.size > 1_500_000) throw new Error('No se pudo reducir la imagen al tamaño permitido.');
    const data = await new Promise<string>((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = () => reject(new Error('No se pudo leer la imagen optimizada.'));
      reader.readAsDataURL(blob as Blob);
    });
    return {mime:'image/jpeg',data};
  }
  async function saveAvatar(file: File | null = avatarDraft) {
    if (!file || avatarUploading) return;
    setAvatarUploading(true); setError(''); setNotice('Subiendo y guardando tu foto de perfil…');
    try {
      const image = await optimizeAvatar(file);
      await api('avatar','POST',image);
      const persisted = await api('me');
      if (!persisted.member?.hasAvatar) throw new Error('El servidor no confirmó el guardado de la foto.');
      const imageCheck = await fetch('/api/community?action=avatar&verify=' + Date.now(), { credentials: 'same-origin', cache: 'no-store' });
      if (!imageCheck.ok) throw new Error('La foto se guardó, pero no se pudo recuperar. Inténtalo nuevamente.');
      setAvatarVersion(Date.now());
      setMember(persisted.member);
      setAvatarDraft(null); setAvatarPreview('');
      setNotice('Foto guardada y verificada. Seguirá disponible al volver a iniciar sesión.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar la foto. Inténtalo nuevamente.');
      setNotice('');
    } finally { setAvatarUploading(false); }
  }
  async function publish(event: FormEvent) {
    event.preventDefault(); if (!draft.trim()) return;
    setBusy(true); setError('');
    try { await api('post', 'POST', { category, body: draft, ...(postImage||{}) }); setDraft(''); setPostImage(null); const feed = await api('feed'); setPosts(feed.posts || []); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo publicar.'); }
    finally { setBusy(false); }
  }
  async function savePostEdit(post: Post) {
    const body = editingDraft.trim();
    if (!body && !post.mediaId) { setError('La publicación debe conservar texto o una imagen.'); return; }
    setBusy(true); setError(''); setNotice('');
    try {
      await api('post-update', 'PATCH', { postId: post.id, body, category: editingCategory, removeMedia: removeEditingImage });
      setEditingPostId(''); setEditingDraft(''); setRemoveEditingImage(false);
      const feed = await api('feed'); setPosts(feed.posts || []);
      setNotice('Publicación actualizada.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo actualizar la publicación.'); }
    finally { setBusy(false); }
  }
  async function deletePost(post: Post) {
    if (!window.confirm('¿Eliminar esta publicación? También se eliminarán sus comentarios y reacciones. Esta acción no se puede deshacer.')) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await api('post-delete', 'DELETE', { postId: post.id });
      setPosts(current => current.filter(item => item.id !== post.id));
      if (editingPostId === post.id) setEditingPostId('');
      setNotice('Publicación eliminada.');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo eliminar la publicación.'); }
    finally { setBusy(false); }
  }
  function beginPostEdit(post: Post) {
    setEditingPostId(post.id); setEditingDraft(post.body || ''); setEditingCategory(post.category); setRemoveEditingImage(false);
    setError(''); setNotice('');
  }
  async function react(postId: string) {
    setBusy(true); setError('');
    try { await api('react', 'POST', { postId }); const feed = await api('feed'); setPosts(feed.posts || []); }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo actualizar la reacción.'); }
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

  async function readImage(file:File) {
    if(file.size>1_500_000) throw new Error('La imagen debe pesar como máximo 1,5 MB.');
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('Usa una imagen JPG, PNG o WebP.');
    const data=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(new Error('No se pudo leer la imagen.'));reader.readAsDataURL(file);});
    return {mime:file.type,data};
  }
  async function uploadPostImage(event:ChangeEvent<HTMLInputElement>){const file=event.target.files?.[0];if(!file)return;try{setPostImage(await readImage(file));}catch(e){setError(e instanceof Error?e.message:'No se pudo leer la imagen.');}event.target.value='';}
  async function publishStory(event:FormEvent){event.preventDefault();if(!storyDraft.trim()&&!storyImage)return;setBusy(true);setError('');try{await api('story','POST',{body:storyDraft,...(storyImage||{})});setStoryDraft('');setStoryImage(null);const result=await api('stories');setStories(result.stories||[]);setNotice('Historia publicada. Estará disponible durante 24 horas.');}catch(e){setError(e instanceof Error?e.message:'No se pudo publicar la historia.');}finally{setBusy(false);}}
  async function sendMessage(event:FormEvent){event.preventDefault();if(!selectedRecipient||!messageDraft.trim())return;setBusy(true);setError('');try{await api('message','POST',{toId:selectedRecipient,body:messageDraft});setMessageDraft('');const result=await api('inbox');setThreads(result.threads||[]);setNotice('Mensaje enviado.');}catch(e){setError(e instanceof Error?e.message:'No se pudo enviar el mensaje.');}finally{setBusy(false);}}

  async function submitPartnerInquiry(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await api('partner-inquiry', 'POST', { organization: partnerName, type: partnerType, contact: partnerContact, email: partnerEmail, message: partnerMessage });
      setPartnerSent(true);
      setPartnerName(''); setPartnerContact(''); setPartnerEmail(''); setPartnerMessage('');
      setNotice('Propuesta recibida. El equipo de THE CIRCLE podrá revisarla.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo enviar la propuesta.');
    } finally { setBusy(false); }
  }

  async function deleteAccount(){
    if(!window.confirm('¿Eliminar definitivamente tu cuenta, publicaciones, historias, mensajes y perfil? Esta acción no se puede deshacer.')) return;
    setBusy(true);setError('');
    try{await api('delete-account','POST');setMember(null);setPosts([]);setStories([]);setThreads([]);setNotice('Tu cuenta y tus datos personales fueron eliminados.');}
    catch(e){setError(e instanceof Error?e.message:'No se pudo eliminar la cuenta.');}
    finally{setBusy(false);}
  }

  async function logout() {
    await api('logout', 'POST'); setMember(null); setPosts([]); setNotice('Sesión cerrada.');
  }

  const postCards = (items: Post[]) => items.map(post => (
    <article key={post.id} className="circle-post-card">
      <div className="circle-post-meta"><button type="button" className="circle-author-link" onClick={() => post.authorId && navigate('/miembros/persona/' + post.authorId)} disabled={!post.authorId}><strong>{post.authorAlias}</strong></button><span>{dateLabel(post.createdAt)}</span></div>
      {editingPostId === post.id ? (
        <form className="circle-form circle-post-edit-form" onSubmit={event => { event.preventDefault(); void savePostEdit(post); }}>
          <label>Texto de la publicación<textarea value={editingDraft} onChange={event => setEditingDraft(event.target.value)} maxLength={2400} rows={4} placeholder="Escribe tu publicación…"/></label>
          <label>Espacio temático<select value={editingCategory} onChange={event => setEditingCategory(event.target.value)}>{categories.map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          {post.mediaId && <label className="circle-check-label"><input type="checkbox" checked={removeEditingImage} onChange={event => setRemoveEditingImage(event.target.checked)}/> Quitar la imagen de esta publicación</label>}
          <div className="circle-post-actions">
            <button type="submit" disabled={busy || (!editingDraft.trim() && (!post.mediaId || removeEditingImage))}><Check size={15}/> Guardar cambios</button>
            <button type="button" disabled={busy} onClick={() => { setEditingPostId(''); setEditingDraft(''); setRemoveEditingImage(false); }}><Ban size={15}/> Cancelar</button>
          </div>
        </form>
      ) : (
        <>
          <button type="button" className="circle-topic-pill" onClick={() => { setFeedFilter(post.category); navigate('/miembros/comunidad'); }}>{categories.find(x => x[0] === post.category)?.[1] || post.category}</button>
          {post.body && <p className="circle-post-body">{post.body}</p>}{post.mediaId && <img className="circle-post-image" src={'/api/community?action=media&id='+post.mediaId+'&postId='+post.id} alt="Imagen compartida en la publicación" loading="lazy"/>}
        </>
      )}
      <div className="circle-post-actions"><span>{post.comments.length} respuestas</span><button type="button" className={post.reactedByMe ? 'is-reacted' : ''} aria-pressed={Boolean(post.reactedByMe)} disabled={busy || editingPostId === post.id} onClick={() => react(post.id)}><Heart size={15} fill={post.reactedByMe ? 'currentColor' : 'none'}/> {post.reactionCount || 0}</button>{post.authorId === member?.id ? <><button type="button" disabled={busy} onClick={() => beginPostEdit(post)}><Pencil size={15}/> Editar</button><button type="button" disabled={busy} onClick={() => deletePost(post)}><Trash2 size={15}/> Eliminar</button></> : <button type="button" onClick={() => reportContent('post', post.id)}>Denunciar</button>}</div>
      <div className="circle-comments">
        {post.comments.map(item => <div className="circle-comment" key={item.id}><span><strong>{item.authorAlias}</strong> · {item.body}</span><button type="button" onClick={() => reportContent('comment', item.id, post.id)}>Denunciar</button></div>)}
        <div className="circle-comment-compose"><input value={commentDrafts[post.id] || ''} onChange={e => setCommentDrafts(old => ({ ...old, [post.id]: e.target.value }))} maxLength={600} placeholder="Responder a la conversación…"/><button type="button" onClick={() => comment(post.id)} disabled={busy || !(commentDrafts[post.id] || '').trim()} aria-label="Enviar respuesta"><Send size={16}/></button></div>
      </div>
    </article>
  ));

  const profileEditor = (
    <div className="circle-content-grid">
      <section className="circle-surface">
        <div className="circle-profile-heading">
          {avatarPreview ? <img src={avatarPreview} alt="Vista previa de tu nueva foto de perfil"/> : member?.hasAvatar ? <img src={'/api/community?action=avatar&v=' + avatarVersion} alt="Imagen de perfil"/> : <div className="circle-avatar-placeholder"><UserRound size={27}/></div>}
          <div><span className="circle-eyebrow">Tu identidad en la comunidad</span><h2>{member?.alias}</h2><p>Tu perfil, bajo tu control.</p></div>
        </div>
        <form onSubmit={saveProfile} className="circle-form">
          <label>Alias<input value={alias} onChange={e => setAlias(e.target.value)} maxLength={48}/></label>
          <label>Presentación<textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={280} rows={3} placeholder="Cuéntale algo a la comunidad…"/></label>
          <label>Ciudad (opcional)<input value={city} onChange={e => setCity(e.target.value)} maxLength={80}/></label>
          <label>Intereses separados por comas<input value={interests} onChange={e => setInterests(e.target.value)} placeholder="Arte, conversación, viajes…"/></label>
          <label>Qué te interesa explorar<textarea value={desires} onChange={e=>setDesires(e.target.value)} maxLength={500} rows={3} placeholder="Temas, deseos o experiencias que te despiertan curiosidad…"/></label>
          <label className="circle-check-label"><input type="checkbox" checked={showDesires} onChange={e=>setShowDesires(e.target.checked)}/> Mostrar mis intereses de exploración a otros miembros</label>
          <label>Límites y acuerdos personales<textarea value={boundaries} onChange={e=>setBoundaries(e.target.value)} maxLength={500} rows={3} placeholder="Qué prefieres, qué no deseas y qué acuerdos son importantes para ti…"/></label>
          <label className="circle-check-label"><input type="checkbox" checked={showBoundaries} onChange={e=>setShowBoundaries(e.target.checked)}/> Mostrar mis límites y acuerdos en mi perfil</label>
          <button disabled={busy} className="circle-primary-button">Guardar perfil</button>
        </form>
        <label className="circle-upload-control"><ImagePlus size={17}/> {avatarDraft ? 'Elegir otra foto' : 'Elegir foto de perfil'}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={selectAvatar}/></label>
        {avatarDraft && <div className="circle-avatar-save-row" aria-live="polite" aria-busy={avatarUploading}><span className="circle-muted-note">{avatarUploading ? 'Subiendo y guardando tu imagen…' : 'Vista previa lista · ' + (avatarDraft.size / 1024 / 1024).toFixed(2) + ' MB'}</span><button type="button" className="circle-primary-button" disabled={avatarUploading} onClick={() => saveAvatar()}>{avatarUploading ? 'Subiendo foto…' : 'Guardar foto'}</button></div>}
        <p className="circle-muted-note">JPG, PNG o WebP. Imagen original de hasta 8 MB; se optimiza antes de guardarla.</p>
      </section>
      <aside className="circle-surface circle-privacy-card"><ShieldCheck size={24}/><h3>Privacidad y convivencia</h3><p>Tu perfil y publicaciones solo están disponibles tras iniciar sesión. No mostramos correos ni teléfonos. Puedes bloquear y denunciar desde la comunidad.</p><button type="button" className="circle-secondary-button" onClick={logout}><LogOut size={15}/> Cerrar sesión</button><button type="button" className="circle-danger-text circle-delete-account" disabled={busy} onClick={deleteAccount}>Eliminar mi cuenta y mis datos</button></aside>
      {blockedMembers.length > 0 && <section className="circle-surface"><span className="circle-eyebrow">Control personal</span><h3>Personas bloqueadas</h3>{blockedMembers.map(person => <div className="circle-blocked-row" key={person.id}><span>{person.alias}{person.city ? ' · ' + person.city : ''}</span><button type="button" className="circle-text-button" disabled={busy} onClick={() => unblockMember(person.id)}>Desbloquear</button></div>)}</section>}
    </div>
  );

  const directoryView = (
    <section className="circle-directory-grid">
      {directory.map(person => <article className="circle-person-card" key={person.id}>
        {person.hasAvatar ? <img src={'/api/community?action=avatar&memberId=' + person.id} alt="" className="circle-person-avatar"/> : <div className="circle-person-avatar circle-avatar-placeholder"><UserRound size={23}/></div>}
        <div className="circle-person-info"><h3><button type="button" className="circle-author-link" onClick={() => navigate('/miembros/persona/' + person.id)}>{person.alias}</button></h3>{person.city && <span>{person.city}</span>}{person.bio && <p>{person.bio}</p>}{person.interests.length > 0 && <div className="circle-interest-list">{person.interests.map(item => <span key={item}>{item}</span>)}</div>}{person.desires&&<p><strong>Le interesa explorar:</strong> {person.desires}</p>}{person.boundaries&&<p><strong>Límites y acuerdos:</strong> {person.boundaries}</p>}</div>
        <div className="circle-person-actions"><button type="button" className="circle-text-button" onClick={()=>{setSelectedRecipient(person.id);navigate('/miembros/mensajes');}}>Enviar mensaje</button><button type="button" className="circle-text-button circle-danger-text" disabled={busy} onClick={() => blockMember(person.id)}>Bloquear</button></div>
      </article>)}
      {directory.length === 0 && <div className="circle-surface circle-empty-state"><Users size={28}/><h3>La comunidad está tomando forma.</h3><p>Los perfiles de las personas que decidan compartir información aparecerán aquí.</p></div>}
    </section>
  );

  return (
    <main className="circle-app">
      <div className="circle-app-container">
        {loading ? <div className="circle-surface circle-loading">Comprobando tu sesión…</div> : !member ? (
          <div className="circle-access-layout circle-access-v2">
            <div className="circle-access-intro circle-access-intro-v2">
              <a className="circle-entry-brand" href="/" aria-label="THE CIRCLE, inicio">
                <img src="/assets/brand/the-circle-mark-coral.png" alt="" />
                <span>THE CIRCLE</span>
              </a>
              <span className="circle-eyebrow">SANTIAGO · COMUNIDAD PARA ADULTOS · +18</span>
              <h1>El deseo nos acerca. <em>El respeto nos conecta.</em></h1>
              <p className="circle-entry-lead">Un espacio para hablar de sexualidad, explorar curiosidades y compartir experiencias sin vergüenza ni juicios. Conoce personas, encuentra conversaciones y construye conexiones a tu propio ritmo.</p>
              <div className="circle-entry-principles">
                <div><span>01</span><strong>Libertad sin presión</strong><small>Tu curiosidad, tus decisiones y tus tiempos.</small></div>
                <div><span>02</span><strong>Consentimiento siempre</strong><small>Los límites se escuchan y se respetan.</small></div>
                <div><span>03</span><strong>Privacidad bajo tu control</strong><small>Tú eliges qué compartir y con quién.</small></div>
              </div>
              <div className="circle-entry-note"><span className="circle-entry-live-dot"></span> Primera etapa gratuita <i>·</i> Comunidad inicial de hasta 500 miembros</div>
            </div>
            <section className="circle-surface circle-access-card circle-access-card-v2">
              <div className="circle-access-card-top"><span className="circle-access-icon"><UserRound size={20}/></span><span className="circle-eyebrow">{authMode === 'register' ? 'TU ESPACIO EMPIEZA AQUÍ' : 'QUÉ BUENO TENERTE DE VUELTA'}</span></div>
              <h2>{authMode === 'register' ? 'Entra a THE CIRCLE.' : 'Vuelve a tu comunidad.'}</h2>
              <p>{authMode === 'register' ? 'Crea tu cuenta gratuita. Te tomará solo un momento.' : 'Inicia sesión para continuar donde lo dejaste.'}</p>
              {error && <div className="circle-feedback is-error" role="alert" style={{ margin: '0 0 1rem' }}>{error}</div>}
              {notice && <div className="circle-feedback" role="status" style={{ margin: '0 0 1rem' }}>{notice}</div>}
              <form onSubmit={submitAuth} className="circle-form">
                {authMode === 'register' && <label>¿Cómo quieres que te conozcan?<input autoComplete="nickname" value={newAlias} onChange={e => setNewAlias(e.target.value)} maxLength={40} minLength={2} required placeholder="Tu alias en la comunidad"/></label>}
                <label>Correo electrónico<input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={254} required placeholder="tu@correo.com"/></label>
                <label>Contraseña<input type="password" autoComplete={authMode === 'register' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} minLength={10} maxLength={128} required placeholder="Mínimo 10 caracteres"/></label>
                <label className="circle-check-label"><input type="checkbox" checked={adultConfirmed} onChange={e => setAdultConfirmed(e.target.checked)}/> Confirmo que tengo 18 años o más y acepto participar respetando la privacidad, los límites y el consentimiento de otras personas.</label>
                <button disabled={busy || !adultConfirmed} className="circle-primary-button">{busy ? 'Un momento…' : authMode === 'register' ? 'Crear cuenta gratuita' : 'Iniciar sesión'} <ArrowRight size={15}/></button>
              </form>
              <p className="circle-muted-note">{authMode === 'register' ? 'Al registrarte confirmas que eres mayor de edad. No necesitas publicar fotos ni completar tu perfil para entrar.' : 'Tus datos de acceso son privados. Nunca compartas tu contraseña.'}</p>
              <div className="circle-auth-switch">{authMode === 'register' ? '¿Ya tienes una cuenta?' : '¿Todavía no formas parte?'} <button type="button" className="circle-text-button" onClick={() => { setAuthMode(authMode === 'register' ? 'login' : 'register'); setError(''); setNotice(''); }}>{authMode === 'register' ? 'Inicia sesión' : 'Crea tu cuenta'}</button></div>
            </section>
            <div className="circle-entry-bottom">THE CIRCLE <span>SEXO · PLACER · CONEXIÓN HUMANA</span><span>La libertad de cada persona empieza por respetar la de las demás.</span></div>
          </div>
        ) : (
          <div className="circle-workspace">
            <aside className="circle-sidebar">
              <a href="/miembros/comunidad" className="circle-brand-lockup"><img className="circle-brand-image" src="/assets/brand/the-circle-mark-coral.png" alt="THE CIRCLE"/><span>THE CIRCLE<small>OPEN COMMUNITY</small></span></a>
              <div className="circle-sidebar-member">{member.hasAvatar ? <img className="circle-sidebar-avatar circle-sidebar-avatar-image" src={'/api/community?action=avatar&v='+avatarVersion} alt=""/> : <span className="circle-sidebar-avatar">{member.alias.slice(0,1).toUpperCase()}</span>}<span><strong>{member.alias}</strong><small>Miembro · +18</small></span></div>
              <nav className="circle-main-nav" aria-label="Espacios de THE CIRCLE">
                <button className={currentSection === 'aprender' ? 'is-current' : ''} onClick={() => navigate('/miembros/aprender')}><Compass size={18}/> Aprender</button>
                <button className={currentSection === 'comunidad' ? 'is-current' : ''} onClick={() => navigate('/miembros/comunidad')}><Home size={18}/> Comunidad</button>
                <button className={currentSection === 'explorar' ? 'is-current' : ''} onClick={() => navigate('/miembros/explorar')}><Search size={18}/> Explorar</button>
                <button className={currentSection === 'conectar' ? 'is-current' : ''} onClick={() => navigate('/miembros/conectar')}><Users size={18}/> Conectar <span className="circle-nav-count">{directory.length}</span></button>
                <button className={currentSection === 'mensajes' ? 'is-current' : ''} onClick={() => navigate('/miembros/mensajes')}><Mail size={18}/> Mensajes</button>
              </nav>
              <button className="circle-profile-link" onClick={() => navigate('/miembros/perfil')}>{member.hasAvatar ? <img className="circle-mini-avatar circle-mini-avatar-image" src={'/api/community?action=avatar&v='+avatarVersion} alt=""/> : <span className="circle-mini-avatar">{member.alias.slice(0,1).toUpperCase()}</span>} Mi perfil <ArrowRight size={15}/></button>
              <div className="circle-sidebar-foot"><span>ABIERTO · +18</span><button onClick={logout}><LogOut size={14}/> Salir</button></div>
            </aside>
            <section className="circle-main-panel">
              <header className="circle-mobile-header"><a className="circle-mobile-brand" href="/miembros/comunidad" aria-label="THE CIRCLE, comunidad"><img className="circle-mobile-brand-mark" src="/assets/brand/the-circle-mark-coral.png" alt=""/><span>THE CIRCLE</span></a><button onClick={() => navigate('/miembros/perfil')}>{member.hasAvatar ? <img className="circle-mobile-avatar-image" src={'/api/community?action=avatar&v='+avatarVersion} alt="Mi perfil"/> : <UserRound size={18}/>}</button></header>
              {(error || notice) && <div className={error ? 'circle-feedback is-error' : 'circle-feedback'} role={error ? 'alert' : 'status'}>{error || notice}<button onClick={() => {setError('');setNotice('');}} aria-label="Cerrar aviso">×</button></div>}
              {currentSection === 'descubrir' && <div className="circle-section">
                <section className="circle-stories-wrap"><div className="circle-section-subhead"><div><span className="circle-eyebrow">MOMENTOS QUE DESAPARECEN</span><h2>Historias · 24 h</h2></div></div><form className="circle-story-create" onSubmit={publishStory}><input value={storyDraft} onChange={e=>setStoryDraft(e.target.value)} maxLength={420} placeholder="Comparte un momento o una idea…"/><label className="circle-media-button"><Camera size={17}/><input type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{const f=e.target.files?.[0];if(f){try{setStoryImage(await readImage(f));}catch(err){setError(err instanceof Error?err.message:'No se pudo leer la imagen.');}}e.target.value='';}}/></label><button disabled={busy||(!storyDraft.trim()&&!storyImage)} className="circle-primary-button">Compartir</button></form>{storyImage&&<p className="circle-muted-note">Imagen de historia preparada.</p>}<div className="circle-stories-row">{stories.map(story=><article className="circle-story-card" key={story.id}>{story.mediaId&&<img src={'/api/community?action=media&id='+story.mediaId+'&storyId='+story.id} alt="Historia" loading="lazy"/>}<strong>{story.authorAlias}</strong>{story.body&&<p>{story.body}</p>}<small>{new Date(story.createdAt).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})}</small></article>)}{stories.length===0&&<span className="circle-muted-note">Sé de las primeras personas en compartir una historia.</span>}</div></section>
                <div className="circle-section-heading"><div><span className="circle-eyebrow">TU ESPACIO · {member.alias}</span><h1>Descubrir</h1><p>Ideas, conversaciones y caminos para entrar en la experiencia.</p></div><span className="circle-private-chip">COMUNIDAD ABIERTA</span></div>
                <div className="circle-welcome-banner"><div><span className="circle-eyebrow">SEXO · PLACER · HEDONISMO</span><h2>La curiosidad es una buena forma de comenzar.</h2><p>Lee, participa, comparte lo que te mueve y encuentra personas con intereses afines.</p><button className="circle-light-button" onClick={() => navigate('/miembros/comunidad')}>Entrar a la conversación <ArrowRight size={15}/></button></div><div className="circle-discovery-art" aria-hidden="true"><div className="circle-3d-orb"><span/><span/><span/><i/><b/></div></div></div>
                <form onSubmit={publish} className="circle-surface circle-composer circle-discovery-composer"><span className="circle-eyebrow">PUBLICACIONES DE LA COMUNIDAD</span><h2>Comparte algo con THE CIRCLE</h2><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select><textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={3} maxLength={2400} placeholder="Una pregunta, una fantasía, una experiencia o una idea que quieras compartir…"/>{postImage && <div className="circle-image-ready">Imagen lista para publicar <button type="button" onClick={()=>setPostImage(null)}><X size={15}/></button></div>}<div className="circle-composer-footer"><label className="circle-media-button"><ImagePlus size={17}/> Foto<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPostImage}/></label><span>{draft.length}/2400</span><button disabled={busy||(!draft.trim()&&!postImage)} className="circle-primary-button">Publicar <Send size={15}/></button></div></form>
                <div className="circle-section-subhead"><div><span className="circle-eyebrow">LO QUE SE ESTÁ CONVERSANDO</span><h2>Actividad reciente</h2></div><button className="circle-text-button" onClick={() => navigate('/miembros/comunidad')}>Ver comunidad <ArrowRight size={14}/></button></div>
                {posts.length ? <div className="circle-post-list">{postCards(posts.slice(0,3))}</div> : <div className="circle-surface circle-empty-state"><MessageCircle size={28}/><h3>La primera conversación puede ser tuya.</h3><p>Abre un tema, plantea una pregunta o comparte una curiosidad.</p><button className="circle-primary-button" onClick={() => navigate('/miembros/comunidad')}>Crear una publicación <ArrowRight size={15}/></button></div>}
                <div className="circle-section-subhead"><div><span className="circle-eyebrow">RUTAS DE EXPLORACIÓN</span><h2>Temas para descubrir</h2></div><button className="circle-text-button" onClick={() => navigate('/miembros/explorar')}>Ver todos <ArrowRight size={14}/></button></div>
                <div className="circle-topic-grid circle-topic-image-grid">
                  <button className="circle-topic-card circle-topic-image-card" onClick={() => {setFeedFilter('swinging');navigate('/miembros/comunidad');}}><span className="circle-topic-visual topic-orb--rose"><i/><b/></span><strong>Swingers y parejas</strong><small>{posts.filter(p=>p.category==='swinging').length} conversaciones</small></button>
                  <button className="circle-topic-card circle-topic-image-card" onClick={() => {setFeedFilter('nudismo');navigate('/miembros/comunidad');}}><span className="circle-topic-visual topic-orb--sand"><i/><b/></span><strong>Nudismo y naturalismo</strong><small>{posts.filter(p=>p.category==='nudismo').length} conversaciones</small></button>
                  <button className="circle-topic-card circle-topic-image-card" onClick={() => {setFeedFilter('fetichismos');navigate('/miembros/comunidad');}}><span className="circle-topic-visual topic-orb--plum"><i/><b/></span><strong>Fetichismos</strong><small>{posts.filter(p=>p.category==='fetichismos').length} conversaciones</small></button>
                  <button className="circle-topic-card circle-topic-image-card" onClick={() => {setFeedFilter('exploracion');navigate('/miembros/comunidad');}}><span className="circle-topic-visual topic-orb--copper"><i/><b/></span><strong>Exploración y hedonismo</strong><small>{posts.filter(p=>p.category==='exploracion').length} conversaciones</small></button>
                </div>
                <section className="circle-education-strip">
                  <div className="circle-section-subhead"><div><span className="circle-eyebrow">CONOCIMIENTO PARA EXPLORAR</span><h2>Disfrutar también es aprender.</h2></div><button className="circle-text-button" onClick={() => navigate('/miembros/aprender')}>Ver contenidos <ArrowRight size={14}/></button></div>
                  <div className="circle-education-grid">
                    <article><span>01 · ACUERDOS</span><h3>Deseo y consentimiento</h3><p>Cómo expresar lo que quieres, escuchar límites y construir experiencias acordadas.</p></article>
                    <article><span>02 · COMUNICACIÓN</span><h3>Hablar de fantasías</h3><p>Conversaciones honestas sobre curiosidades, expectativas y preferencias.</p></article>
                    <article><span>03 · CUIDADO</span><h3>Sexo más seguro</h3><p>Información práctica para reducir riesgos y tomar decisiones informadas.</p></article>
                  </div>
                </section>
                <section className="circle-partner-strip">
                  <div><span className="circle-eyebrow">THE CIRCLE · PARTNERS</span><h2>El placer también conecta proyectos.</h2><p>Marcas, tiendas para adultos, espacios, eventos, creadores y especialistas pueden colaborar con nuestra comunidad.</p></div>
                  <button className="circle-light-button" onClick={() => navigate('/miembros/partners')}>Proponer colaboración <ArrowRight size={15}/></button>
                </section>
              </div>}
              {publicProfileId && <div className="circle-section">
                <div className="circle-section-heading"><div><span className="circle-eyebrow">PERSONAS DE THE CIRCLE</span><h1>Perfil</h1><p>Conoce a quien participa en la comunidad, respetando lo que ha decidido compartir.</p></div><button type="button" className="circle-light-button" onClick={() => navigate('/miembros/comunidad')}>Volver a Comunidad</button></div>
                {publicProfileLoading ? <div className="circle-surface circle-loading">Cargando perfil…</div> : publicProfile ? <article className="circle-person-card circle-public-profile">
                  {publicProfile.hasAvatar ? <img src={'/api/community?action=avatar&memberId=' + publicProfile.id} alt={'Foto de ' + publicProfile.alias} className="circle-person-avatar"/> : <div className="circle-person-avatar circle-avatar-placeholder"><UserRound size={28}/></div>}
                  <div className="circle-person-info"><h2>{publicProfile.alias}</h2>{publicProfile.city && <span>{publicProfile.city}</span>}{publicProfile.bio && <p>{publicProfile.bio}</p>}{publicProfile.interests.length > 0 && <div className="circle-interest-list">{publicProfile.interests.map(item => <span key={item}>{item}</span>)}</div>}{publicProfile.desires && <p><strong>Le interesa explorar:</strong> {publicProfile.desires}</p>}{publicProfile.boundaries && <p><strong>Límites y acuerdos:</strong> {publicProfile.boundaries}</p>}</div>
                  <div className="circle-person-actions"><button type="button" className="circle-primary-button" onClick={() => { setSelectedRecipient(publicProfile.id); navigate('/miembros/mensajes'); }}>Enviar mensaje</button><button type="button" className="circle-text-button circle-danger-text" disabled={busy} onClick={() => blockMember(publicProfile.id)}>Bloquear</button></div>
                </article> : <div className="circle-surface circle-empty-state"><UserRound size={28}/><h3>Perfil no disponible</h3><p>Puede que la persona haya cerrado su cuenta o que no exista una relación de visibilidad entre ambos perfiles.</p><button type="button" className="circle-primary-button" onClick={() => navigate('/miembros/comunidad')}>Volver a Comunidad</button></div>}
              </div>}
              {currentSection === 'comunidad' && <div className="circle-section">
                <section className="circle-stories-wrap" aria-label="Historias de la comunidad">
                  <div className="circle-section-subhead"><div><span className="circle-eyebrow">MOMENTOS DE LA COMUNIDAD</span><h2>Historias · 24 h</h2></div><span className="circle-private-chip">{stories.length} ACTIVAS</span></div>
                  <form className="circle-story-create" onSubmit={publishStory}>
                    <input value={storyDraft} onChange={e=>setStoryDraft(e.target.value)} maxLength={420} placeholder="Comparte un momento o una idea…"/>
                    <label className="circle-media-button"><Camera size={17}/><input type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{const file=e.target.files?.[0];if(file){try{setStoryImage(await readImage(file));}catch(err){setError(err instanceof Error?err.message:'No se pudo leer la imagen.');}}e.target.value='';}}/></label>
                    <button disabled={busy||(!storyDraft.trim()&&!storyImage)} className="circle-primary-button">Compartir</button>
                  </form>
                  {storyImage&&<p className="circle-muted-note">Imagen preparada para tu historia.</p>}
                  <div className="circle-stories-row">{stories.map(story=><article className="circle-story-card" key={story.id}>{story.mediaId&&<img src={'/api/community?action=media&id='+story.mediaId+'&storyId='+story.id} alt="Historia compartida" loading="lazy"/>}<strong>{story.authorAlias}</strong>{story.body&&<p>{story.body}</p>}<small>{new Date(story.createdAt).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})}</small></article>)}{stories.length===0&&<span className="circle-muted-note">Comparte la primera historia y abre una ventana a tu día.</span>}</div>
                </section>
                <div className="circle-section-heading"><div><span className="circle-eyebrow">EL ESPACIO COMÚN</span><h1>Comunidad</h1><p>Conversaciones reales, experiencias y preguntas sin tabú.</p></div></div>
                <form onSubmit={publish} className="circle-surface circle-composer"><span className="circle-eyebrow">ABRE UNA CONVERSACIÓN</span><h2>¿Qué te gustaría compartir?</h2><select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select><textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={4} maxLength={2400} placeholder="Una preferencia, una fantasía, una experiencia o algo que te dé curiosidad…"/>{postImage && <div className="circle-image-ready">Imagen lista para publicar <button type="button" onClick={()=>setPostImage(null)}><X size={15}/></button></div>}<div className="circle-composer-footer"><label className="circle-media-button"><ImagePlus size={17}/> Foto<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPostImage}/></label><span>{draft.length}/2400</span><button disabled={busy || (!draft.trim()&&!postImage)} className="circle-primary-button">Publicar <Send size={15}/></button></div></form>
                <div className="circle-filter-row"><button className={feedFilter==='todas'?'is-selected':''} onClick={()=>setFeedFilter('todas')}>Todo</button>{categories.map(([value,label])=><button key={value} className={feedFilter===value?'is-selected':''} onClick={()=>setFeedFilter(value)}>{label}</button>)}</div>
                {visiblePosts.length ? <div className="circle-post-list">{postCards(visiblePosts)}</div> : <div className="circle-surface circle-empty-state"><MessageCircle size={28}/><h3>{posts.length ? 'Todavía no hay publicaciones en este tema.' : 'Aquí empieza la conversación.'}</h3><p>Participa a tu ritmo. No hay contenido de relleno ni actividad simulada.</p></div>}
              </div>}
              {currentSection === 'aprender' && <div className="circle-section">
                <div className="circle-section-heading"><div><span className="circle-eyebrow">SEXO · PLACER · CONOCIMIENTO</span><h1>Aprender</h1><p>Información para explorar con libertad, comunicación y acuerdos claros.</p></div></div>
                <div className="circle-learning-list">
                  <article><span>01 / DESEO Y CONSENTIMIENTO</span><h2>El consentimiento se conversa, no se presupone.</h2><p>Un encuentro satisfactorio parte de decisiones libres, explícitas y reversibles. Preguntar, escuchar y respetar un cambio de opinión forma parte del placer compartido.</p></article>
                  <article><span>02 / FANTASÍAS Y COMUNICACIÓN</span><h2>Hablar de lo que te excita también es explorar.</h2><p>Compartir fantasías no obliga a llevarlas a la práctica. Conversar sobre curiosidades, límites y expectativas permite descubrir afinidades sin presión.</p></article>
                  <article><span>03 / CUIDADO SEXUAL</span><h2>El cuidado también forma parte de la experiencia.</h2><p>La prevención de infecciones de transmisión sexual, el uso adecuado de barreras y el acceso a información sanitaria confiable ayudan a tomar decisiones conscientes.</p></article>
                  <article><span>04 / PRÁCTICAS Y LÍMITES</span><h2>Explorar requiere acuerdos específicos.</h2><p>En prácticas nuevas o intensas, acuerden previamente señales, límites, cuidados y formas de detenerse. Nadie tiene que justificar un límite.</p></article>
                </div>
                <section className="circle-partner-strip"><div><span className="circle-eyebrow">CONVERSACIÓN ABIERTA</span><h2>¿Qué tema te gustaría explorar?</h2><p>Propón una conversación para que la comunidad la desarrolle.</p></div><button className="circle-light-button" onClick={() => navigate('/miembros/comunidad')}>Ir al foro <ArrowRight size={15}/></button></section>
              </div>}
              {currentSection === 'partners' && <div className="circle-section">
                <div className="circle-section-heading"><div><span className="circle-eyebrow">ECOSISTEMA COMERCIAL</span><h1>Partners</h1><p>Colaboraciones reales alrededor del sexo, el placer y las experiencias para adultos.</p></div></div>
                <div className="circle-partner-intro"><span className="circle-eyebrow">COLABORAMOS CON</span><div className="circle-partner-types"><span>Marcas y tiendas para adultos</span><span>Eventos y espacios</span><span>Creadores eróticos</span><span>Especialistas</span><span>Experiencias y comunidades</span></div></div>
                <form className="circle-surface circle-partner-form" onSubmit={submitPartnerInquiry}>
                  <span className="circle-eyebrow">PROPÓN UNA COLABORACIÓN</span><h2>Conversemos sobre lo que podemos crear juntos.</h2>
                  {partnerSent && <p className="circle-partner-success">Tu propuesta fue enviada.</p>}
                  <label>Marca, proyecto u organización<input value={partnerName} onChange={e=>setPartnerName(e.target.value)} maxLength={100} required placeholder="Nombre del proyecto"/></label>
                  <label>Tipo de colaboración<select value={partnerType} onChange={e=>setPartnerType(e.target.value)}><option>Marca o tienda para adultos</option><option>Evento, club o espacio</option><option>Creación de contenido erótico</option><option>Especialista o educación sexual</option><option>Experiencia o comunidad</option><option>Otro</option></select></label>
                  <label>Persona de contacto<input value={partnerContact} onChange={e=>setPartnerContact(e.target.value)} maxLength={80} required placeholder="Nombre y apellido"/></label>
                  <label>Correo de contacto<input type="email" value={partnerEmail} onChange={e=>setPartnerEmail(e.target.value)} maxLength={254} required placeholder="contacto@organizacion.com"/></label>
                  <label>¿Qué colaboración tienes en mente?<textarea value={partnerMessage} onChange={e=>setPartnerMessage(e.target.value)} maxLength={1800} rows={4} required placeholder="Cuéntanos qué propones…"/></label>
                  <button className="circle-primary-button" disabled={busy}>{busy ? 'Enviando…' : 'Enviar propuesta'} <Send size={15}/></button>
                </form>
              </div>}
              {currentSection === 'explorar' && <div className="circle-section">
                <div className="circle-section-heading"><div><span className="circle-eyebrow">TUS CURIOSIDADES, TUS RUTAS</span><h1>Explorar</h1><p>Elige un tema y encuentra conversaciones relacionadas.</p></div></div>
                <div className="circle-explore-intro"><h2>No hay una sola manera de vivir el deseo.</h2><p>Explora libremente. Los temas son puertas de entrada, no etiquetas que definan quién eres.</p></div>
                <div className="circle-explore-grid">{categories.map(([value,label],i)=><button key={value} className="circle-explore-card" onClick={()=>{setFeedFilter(value);navigate('/miembros/comunidad');}}><span className="circle-explore-index">{String(i+1).padStart(2,'0')}</span><strong>{label}</strong><span>{posts.filter(p=>p.category===value).length} publicaciones</span><ArrowRight size={17}/></button>)}</div>
              </div>}
              {currentSection === 'mensajes' && <div className="circle-section"><div className="circle-section-heading"><div><span className="circle-eyebrow">CONVERSACIONES PRIVADAS</span><h1>Mensajes</h1><p>Habla directamente con miembros de la comunidad.</p></div></div><form className="circle-surface circle-message-compose" onSubmit={sendMessage}><label>Enviar a<select value={selectedRecipient} onChange={e=>setSelectedRecipient(e.target.value)}><option value="">Elige una persona</option>{directory.map(p=><option key={p.id} value={p.id}>{p.alias}</option>)}</select></label><textarea value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} rows={3} maxLength={1200} placeholder="Escribe un mensaje respetuoso…"/><button className="circle-primary-button" disabled={busy||!selectedRecipient||!messageDraft.trim()}>Enviar mensaje <Send size={15}/></button></form><div className="circle-message-threads">{threads.map(thread=><article className="circle-surface circle-thread-card" key={thread.memberId}><h3>{thread.alias}</h3>{thread.messages.map(msg=><p className={msg.fromId===member.id?'circle-message-mine':'circle-message-theirs'} key={msg.id}>{msg.body}<small>{new Date(msg.createdAt).toLocaleString('es-CL')}</small></p>)}</article>)}{threads.length===0&&<div className="circle-surface circle-empty-state"><Mail size={28}/><h3>Tus conversaciones empiezan aquí.</h3><p>Explora los perfiles y envía un primer mensaje cuando exista afinidad.</p><button className="circle-primary-button" onClick={()=>navigate('/miembros/conectar')}>Conocer miembros</button></div>}</div></div>}
              {currentSection === 'conectar' && <div className="circle-section">
                <div className="circle-section-heading"><div><span className="circle-eyebrow">PERSONAS, NO PERFILES PÚBLICOS</span><h1>Conectar</h1><p>Conoce a quienes han decidido compartir algo de sí mismos.</p></div><span className="circle-private-chip">{directory.length} MIEMBROS VISIBLES</span></div>
                {directoryView}
              </div>}
              {currentSection === 'perfil' && <div className="circle-section"><div className="circle-section-heading"><div><span className="circle-eyebrow">TU CUENTA</span><h1>Mi perfil</h1><p>Administra lo que compartes y tus controles personales.</p></div></div>{profileEditor}</div>}
              {!['descubrir','comunidad','explorar','aprender','partners','conectar','mensajes','perfil'].includes(currentSection) && <div className="circle-section"><div className="circle-empty-state"><h2>Este espacio todavía no está disponible.</h2><button className="circle-primary-button" onClick={()=>navigate('/miembros/comunidad')}>Volver a Comunidad</button></div></div>}
              <footer className="circle-app-footer">THE CIRCLE · SEXO · PLACER · HEDONISMO <span>Tu libertad termina donde comienza el consentimiento de otra persona.</span></footer>
            </section>
            <nav className="circle-mobile-nav" aria-label="Navegación móvil">
              <button className={currentSection==='aprender'?'is-current':''} onClick={()=>navigate('/miembros/aprender')}><Compass size={19}/><span>Aprender</span></button>
              <button className={currentSection==='comunidad'?'is-current':''} onClick={()=>navigate('/miembros/comunidad')}><Home size={19}/><span>Comunidad</span></button>
              <button className={currentSection==='explorar'?'is-current':''} onClick={()=>navigate('/miembros/explorar')}><Search size={19}/><span>Explorar</span></button>
              <button className={currentSection==='conectar'?'is-current':''} onClick={()=>navigate('/miembros/conectar')}><Users size={19}/><span>Conectar</span></button>
              <button className={currentSection==='mensajes'?'is-current':''} onClick={()=>navigate('/miembros/mensajes')}><Mail size={19}/><span>Mensajes</span></button>
            </nav>
          </div>
        )}
      </div>
    </main>
  );
}
