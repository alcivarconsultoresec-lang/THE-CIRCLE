import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Compass, Heart, Home, LogOut, MessageCircle, Send, ShieldCheck, Flag, Sparkles, Users, UserRound, ImagePlus, X, Plus, Newspaper } from 'lucide-react';
import { ProfilePage } from '../features/profile/ProfilePage';
import { DiscoveryPage } from '../features/discovery/DiscoveryPage';
import { MessagingPage } from '../features/messaging/MessagingPage';
import { StoriesBar } from '../features/stories/StoriesBar';
import { EditorialPage } from '../features/editorial/EditorialPage';
import { NewsPage, NewsTickerWidget } from '../features/news/NewsPage';
import { ConnectionPage } from '../features/connections/ConnectionPage';
import { InstallAppButton } from '../features/pwa/InstallAppButton';
import { prepareCommunityImage, type PreparedCommunityImage } from '../features/community/prepareCommunityImage';
import { LivingSplash } from '../features/community/LivingSplash';
import { messageOf, request } from './api';
import type { Member, Post } from './types';
import { BrandLogo } from './BrandLogo';

type Props = { member: Member; onLogout: () => void };
const sections = [
  { id: 'comunidad', label: 'Comunidad', icon: Home },
  { id: 'noticias', label: 'Noticias', icon: Newspaper },
  { id: 'explorar', label: 'Explorar', icon: Compass },
  { id: 'aprender', label: 'Historias', icon: Sparkles },
  { id: 'conectar', label: 'Conectar', icon: Users },
  { id: 'mensajes', label: 'Mensajes', icon: MessageCircle }
];

export function CommunityShell({ member, onLogout }: Props) {
  const [section, setSection] = useState('comunidad');
  const [profileTargetId, setProfileTargetId] = useState<string | undefined>(undefined);
  const [feedFilter, setFeedFilter] = useState('todas');
  const [messageTarget, setMessageTarget] = useState<{ id: string; alias: string; city?: string; hasAvatar?: boolean } | null>(null);
  const openSection = (next: string) => {
    if (next === 'comunidad') setFeedFilter('todas');
    if (next !== 'explorar') setProfileTargetId(undefined);
    if (next !== 'mensajes') setMessageTarget(null);
    const commit = () => setSection(next);
    const transitionDocument = document as Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (transitionDocument.startViewTransition && !reduceMotion) {
      transitionDocument.startViewTransition(commit);
    } else {
      commit();
    }
  };
  const openMemberProfile = (memberId: string) => {
    if (memberId === currentMember.id) { openSection('perfil'); return; }
    setProfileTargetId(memberId);
    setSection('explorar');
  };
  const closeMemberProfile = () => { setProfileTargetId(undefined); setSection('comunidad'); };
  const [currentMember, setCurrentMember] = useState(member);
  const [posts, setPosts] = useState<Post[]>([]);
  const [feedLoading, setFeedLoading] = useState(true);
  const [draft, setDraft] = useState('');
  const [selectedImage, setSelectedImage] = useState<PreparedCommunityImage | null>(null);
  const [preparingImage, setPreparingImage] = useState(false);
  const [category, setCategory] = useState('conversacion');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [reportTarget, setReportTarget] = useState<{ type: 'post' | 'comment'; id: string; parentId?: string } | null>(null);
  const [reportReason, setReportReason] = useState('acoso');
  const [reportDetails, setReportDetails] = useState('');
  const [reportBusy, setReportBusy] = useState(false);
  const [reportError, setReportError] = useState('');
  const [reportNotice, setReportNotice] = useState('');

  const loadFeed = useCallback(async () => {
    setFeedLoading(true);
    setError('');
    try {
      const result = await request<{ posts: Post[] }>('feed');
      setPosts(result.posts || []);
    } finally {
      setFeedLoading(false);
    }
  }, []);

  useEffect(() => {
    return () => { if (selectedImage?.previewUrl) URL.revokeObjectURL(selectedImage.previewUrl); };
  }, [selectedImage]);

  useEffect(() => {
    let active = true;
    loadFeed().catch(cause => {
      if (active) setError(messageOf(cause, 'No se pudo cargar la comunidad.'));
    });
    return () => { active = false; };
  }, [loadFeed]);

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim() && !selectedImage) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await request('post', 'POST', { category, body: draft.trim(), mime: selectedImage?.mime, data: selectedImage?.data });
      setDraft('');
      setSelectedImage(null);
      setNotice('Ya está ahí. Que empiece la conversación.');
      try {
        await loadFeed();
      } catch {
        setError('Tu publicación se guardó, pero no se pudo actualizar el feed. Puedes reintentar la carga.');
      }
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo publicar.'));
    } finally { setBusy(false); }
  }

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setPreparingImage(true); setError(''); setNotice('');
    try {
      const prepared = await prepareCommunityImage(file);
      setSelectedImage(prepared);
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo preparar la imagen.'));
    } finally { setPreparingImage(false); }
  }

  async function comment(postId: string) {
    const body = (commentDrafts[postId] || '').trim();
    if (body.length < 2) return;
    setError('');
    try {
      await request('comment', 'POST', { postId, body });
      setCommentDrafts(current => ({ ...current, [postId]: '' }));
      try { await loadFeed(); }
      catch { setError('Tu comentario se publicó, pero no se pudo actualizar el feed.'); }
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo publicar el comentario.'));
    }
  }

  async function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reportTarget || reportBusy) return;
    const reason = [reportReason, reportDetails.trim()].filter(Boolean).join(': ').slice(0, 240);
    setReportBusy(true); setReportError('');
    try {
      await request('report', 'POST', { ...reportTarget, reason });
      setReportTarget(null);
      setReportDetails('');
      setReportNotice('Gracias. Hemos recibido tu denuncia para revisión.');
      window.setTimeout(() => setReportNotice(''), 6000);
    } catch (cause) {
      setReportError(messageOf(cause, 'No se pudo enviar la denuncia. Inténtalo nuevamente.'));
    } finally {
      setReportBusy(false);
    }
  }

  async function react(postId: string) {
    setError('');
    try {
      await request('react', 'POST', { postId });
      try { await loadFeed(); }
      catch { setError('La reacción se guardó, pero no se pudo actualizar el feed.'); }
    } catch (cause) { setError(messageOf(cause, 'No se pudo actualizar la reacción.')); }
  }

  async function logout() {
    setBusy(true);
    try {
      await request('logout', 'POST');
      onLogout();
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo cerrar la sesión.'));
    } finally { setBusy(false); }
  }

  return (
    <div className="tc-community">
      <header className="tc-topbar">
        <a className="tc-brand tc-brand--compact" href="/miembros/comunidad"><BrandLogo compact /></a>
        <div className="tc-topbar__right"><InstallAppButton /><button className="tc-profile-shortcut" type="button" onClick={() => openSection('perfil')} aria-label="Abrir mi perfil"><span className="tc-profile-shortcut__avatar">{currentMember.hasAvatar ? <img src="/api/community?action=avatar" alt="" /> : currentMember.alias.slice(0,1).toUpperCase() || <UserRound size={17} />}</span><span>Mi perfil</span></button><span className="tc-member-greeting">Hola, {currentMember.alias}</span><button className="tc-icon-button" type="button" onClick={logout} disabled={busy} aria-label="Cerrar sesión"><LogOut size={19} /></button></div>
      </header>
      <div className="tc-layout">
        <aside className="tc-sidebar">
          <div className="tc-sidebar__welcome"><span className="tc-eyebrow">SEXO · FIESTAS · ENCUENTROS</span><h2>Donde se viene<br /><em>a culear y compartir.</em></h2><p>Gente adulta, ganas reales y encuentros sin caretas.</p></div>
          <nav aria-label="Navegación principal" className="tc-side-nav">
            {sections.map(item => { const Icon = item.icon; return <button type="button" key={item.id} className={section === item.id ? 'is-active' : ''} aria-current={section === item.id ? 'page' : undefined} onClick={() => openSection(item.id)}><Icon size={19} /><span>{item.label}</span></button>; })}
          </nav>
          <div className="tc-sidebar__principle"><ShieldCheck size={18} /><span>Aquí nadie le debe sexo a nadie: las ganas tienen que ser mutuas.</span></div>
        </aside>
        <main className="tc-main">
          {section === 'perfil' ? <ProfilePage member={currentMember} onUpdated={setCurrentMember} onDeleted={onLogout} /> : section === 'explorar' ? <DiscoveryPage initialProfileId={profileTargetId} onProfileClose={closeMemberProfile} onMessage={contact => { setMessageTarget(contact); setSection('mensajes'); }} onBlocked={() => { void loadFeed().catch(cause => setError(messageOf(cause, 'No se pudo actualizar la comunidad.'))); }} /> : section === 'mensajes' ? <MessagingPage currentMemberId={currentMember.id} initialContact={messageTarget} /> : section === 'noticias' ? <NewsPage /> : section === 'aprender' ? <EditorialPage /> : section === 'conectar' ? <ConnectionPage posts={posts} onOpenTopic={(topic) => { setFeedFilter(topic); setCategory(topic); setSection('comunidad'); }} /> : section === 'comunidad' ? (
            <>
              <NewsTickerWidget onOpen={() => openSection('noticias')} />
              <LivingSplash variant="community" eyebrow="THE CIRCLE · SANTIAGO · +18" title="Las ganas" highlight="se encuentran aquí." description="Una comunidad +18 para conocer gente, tirar, culear, compartir fantasías, armar fiestas y encontrar con quién pasarlo bien." action={<button type="button" onClick={() => document.getElementById('tc-post-draft')?.focus()}>Contar qué andas buscando <Send size={16} /></button>} />
              <StoriesBar currentMemberId={currentMember.id} currentAlias={currentMember.alias} />
              <form className="tc-composer" onSubmit={publish}>
                <div className="tc-composer__top"><div className="tc-avatar">{currentMember.alias.slice(0,1).toUpperCase()}</div><label htmlFor="tc-post-draft">¿Qué andas buscando: un polvo, un trío, una fiesta, nudismo o conocer gente?</label></div>
                <textarea id="tc-post-draft" value={draft} onChange={event => setDraft(event.target.value)} maxLength={2400} placeholder="Di lo que te calienta, lo que buscas o el plan que te gustaría armar." />
                {selectedImage && <div className="tc-composer__preview"><img src={selectedImage.previewUrl} alt="Vista previa de tu imagen" /><button type="button" onClick={() => setSelectedImage(null)} aria-label="Quitar imagen"><X size={17} /></button><span>Imagen optimizada para compartir</span></div>}
                <div className="tc-composer__bottom">
                  <div className="tc-composer__tools">
                    <label className="tc-image-picker"><ImagePlus size={17} /><span>{preparingImage ? 'Preparando…' : 'Añadir imagen'}</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseImage} disabled={preparingImage || busy} /></label>
                    <select aria-label="Tema de publicación" value={category} onChange={event => setCategory(event.target.value)}><option value="conversacion">Hablar sin filtro</option><option value="preguntas">¿Quién se suma?</option><option value="deseo">Ganas y preferencias</option><option value="exploracion">Encuentros</option><option value="cultura">Panoramas y datos</option><option value="experiencias">Historias reales</option><option value="fantasias">Fantasías y morbo</option><option value="fetichismos">Fetiches y gustos</option><option value="bdsm">BDSM</option><option value="swinging">Intercambio de parejas</option><option value="nudismo">Nudismo</option></select>
                  </div>
                  <button className="tc-primary-button tc-primary-button--small" type="submit" disabled={busy || preparingImage || (!draft.trim() && !selectedImage)}><Send size={16} /> {busy ? 'Publicando…' : 'Publicar'}</button>
                </div>
              </form>
              {error && <p className="tc-form-error tc-inline-message" role="alert">{error}</p>}
              {notice && <p className="tc-success-message" role="status">{notice}</p>}
              <div className="tc-feed-heading"><div><h2>{feedFilter === 'todas' ? 'Lo que se está moviendo' : 'Publicaciones por tema'}</h2><button type="button" className="tc-feed-reset" onClick={() => setFeedFilter('todas')}>Ver todas</button></div><span>{posts.filter(post => feedFilter === 'todas' || post.category === feedFilter).length} publicaciones</span></div>
              {feedLoading && posts.length > 0 && <div className="tc-feed-state" role="status">Actualizando publicaciones…</div>}
              <div className="tc-feed">
                {feedLoading && posts.length === 0 ? <div className="tc-feed-state" role="status">Cargando publicaciones…</div> : error && posts.length === 0 ? <div className="tc-empty-state"><h3>No pudimos cargar la comunidad.</h3><p>Tu sesión sigue abierta. Puedes volver a intentarlo.</p><button type="button" onClick={() => void loadFeed().catch(cause => setError(messageOf(cause, 'No se pudo cargar la comunidad.')))}>Reintentar</button></div> : posts.filter(post => feedFilter === 'todas' || post.category === feedFilter).length === 0 ? <div className="tc-empty-state"><Sparkles size={22} /><h3>{feedFilter === 'todas' ? 'Siempre hay alguien buscando un primer encuentro.' : 'Todavía nadie se ha lanzado con este tema.'}</h3><p>{feedFilter === 'todas' ? '¿Tienes ganas de un encuentro, un trío, una fiesta o simplemente conocer gente? Publica tu idea y ve quién se suma.' : 'Abre el tema: cuenta qué buscas y deja que la gente interesada responda.'}</p><button type="button" onClick={() => { setCategory(feedFilter === 'todas' ? 'conversacion' : feedFilter); document.getElementById('tc-post-draft')?.focus(); }}>Publicar lo que busco</button></div> : posts.filter(post => feedFilter === 'todas' || post.category === feedFilter).map(post => (
                  <article className="tc-post" key={post.id}>
                    <div className="tc-post__meta"><button type="button" className="tc-post__author" onClick={() => openMemberProfile(post.authorId)} aria-label={`Ver perfil de ${post.authorAlias}`}><span className="tc-avatar tc-avatar--small">{post.authorHasAvatar ? <img src={`/api/community?action=avatar&memberId=${encodeURIComponent(post.authorId)}`} alt="" loading="lazy" /> : post.authorAlias.slice(0,1).toUpperCase()}</span><span className="tc-post__author-copy"><strong>{post.authorAlias}</strong><span>{post.category} · {new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium' }).format(new Date(post.createdAt))}</span></span></button></div>
                    {post.body && <p className="tc-post__body">{post.body}</p>}
                    {post.mediaId && <img className="tc-post__media" src={`/api/community?action=media&id=${encodeURIComponent(post.mediaId)}&postId=${encodeURIComponent(post.id)}`} alt="Imagen compartida por un miembro" loading="lazy" /> }
                    <div className="tc-post__actions"><button type="button" onClick={() => react(post.id)}><Heart size={17} fill={post.reactedByMe ? 'currentColor' : 'none'} /> {post.reactionCount || 0}</button><span>{post.comments?.length || 0} comentarios</span>{post.authorId !== currentMember.id && <button type="button" className="tc-report-trigger" onClick={() => { setReportTarget({ type: 'post', id: post.id }); setReportReason('acoso'); setReportDetails(''); setReportError(''); }}><Flag size={15} /> Denunciar</button>}</div>
                    {post.comments?.length > 0 && <div className="tc-comments">{post.comments.map(commentItem => <div className="tc-comment-item" key={commentItem.id}><p><button type="button" className="tc-inline-profile-link" onClick={() => openMemberProfile(commentItem.authorId)}>{commentItem.authorAlias}</button> {commentItem.body}</p>{commentItem.authorId !== currentMember.id && <button type="button" className="tc-report-trigger tc-report-trigger--comment" onClick={() => { setReportTarget({ type: 'comment', id: commentItem.id, parentId: post.id }); setReportReason('acoso'); setReportDetails(''); setReportError(''); }} aria-label={`Denunciar comentario de ${commentItem.authorAlias}`}><Flag size={13} /> Denunciar</button>}</div>)}</div>}
                    <form className="tc-comment-form" onSubmit={event => { event.preventDefault(); void comment(post.id); }}><input aria-label="Escribe un comentario" value={commentDrafts[post.id] || ''} onChange={event => setCommentDrafts(current => ({ ...current, [post.id]: event.target.value }))} minLength={2} maxLength={600} placeholder="Añade una respuesta…" /><button type="submit" disabled={(commentDrafts[post.id] || '').trim().length < 2}><Send size={16} /><span>Responder</span></button></form>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <section className="tc-coming-soon"><span className="tc-eyebrow">THE CIRCLE · {section.toUpperCase()}</span><h1>Un espacio para<br /><em>encontrarnos de verdad.</em></h1><p>Estamos preparando este espacio para sumar más perfiles, conversaciones, fiestas y propuestas de encuentro.</p><button type="button" className="tc-text-button" onClick={() => setSection('comunidad')}>Volver a Comunidad <Plus size={17} /></button></section>
          )}
          <footer className="tc-commercial-footer">
            <div className="tc-commercial-footer__sponsor"><span className="tc-commercial-footer__eyebrow">GENTE CON GANAS DE CONOCERSE</span><span className="tc-commercial-footer__message">Fiestas, espacios y experiencias <em>para adultos.</em></span><span className="tc-commercial-footer__contact">PROPUESTAS PARA COLABORAR</span></div>
            <div className="tc-commercial-footer__bottom"><span>THE CIRCLE · SANTIAGO · +18</span><span>Privacidad <i>·</i> Acuerdos <i>·</i> Respeto mutuo</span></div>
          </footer>
        </main>
      </div>
      {reportNotice && <p className="tc-report-confirmation" role="status">{reportNotice}</p>}
      {reportTarget && <div className="tc-report-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget && !reportBusy) setReportTarget(null); }}>
        <section className="tc-report-dialog" role="dialog" aria-modal="true" aria-labelledby="tc-report-title">
          <button type="button" className="tc-report-close" onClick={() => setReportTarget(null)} disabled={reportBusy} aria-label="Cerrar denuncia"><X size={19} /></button>
          <span className="tc-eyebrow">CUIDAMOS EL ESPACIO</span>
          <h2 id="tc-report-title">Denunciar {reportTarget.type === 'post' ? 'publicación' : 'comentario'}</h2>
          <p>La denuncia es privada. El equipo responsable podrá revisar el contenido y tomar las medidas correspondientes.</p>
          <form onSubmit={submitReport}>
            <label htmlFor="tc-report-reason">Motivo</label>
            <select id="tc-report-reason" value={reportReason} onChange={event => setReportReason(event.target.value)} disabled={reportBusy}>
              <option value="acoso">Acoso o intimidación</option>
              <option value="consentimiento">Falta de respeto al consentimiento o los límites</option>
              <option value="odio">Discriminación o discurso de odio</option>
              <option value="exposicion">Exposición de datos o imágenes privadas</option>
              <option value="contenido">Contenido sexual no solicitado o inapropiado</option>
              <option value="spam">Spam, fraude o suplantación</option>
              <option value="otro">Otro motivo</option>
            </select>
            <label htmlFor="tc-report-details">Detalles adicionales (opcional)</label>
            <textarea id="tc-report-details" value={reportDetails} onChange={event => setReportDetails(event.target.value)} maxLength={150} rows={3} placeholder="Describe brevemente lo ocurrido…" disabled={reportBusy} />
            {reportError && <p className="tc-form-error" role="alert">{reportError}</p>}
            <div className="tc-report-dialog__actions"><button type="button" onClick={() => setReportTarget(null)} disabled={reportBusy}>Cancelar</button><button type="submit" className="tc-primary-button" disabled={reportBusy}>{reportBusy ? 'Enviando…' : 'Enviar denuncia'}</button></div>
          </form>
        </section>
      </div>}
      <nav className="tc-bottom-nav" aria-label="Navegación móvil">
        {sections.map(item => { const Icon = item.icon; return <button type="button" key={item.id} className={section === item.id ? 'is-active' : ''} aria-current={section === item.id ? 'page' : undefined} onClick={() => openSection(item.id)}><Icon size={19} /><span>{item.label}</span></button>; })}
      </nav>
    </div>
  );
}
