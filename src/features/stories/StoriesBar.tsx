import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, Clock3, ImagePlus, Plus, Send, X } from 'lucide-react';
import { messageOf, request } from '../../app/api';
import { prepareCommunityImage, type PreparedCommunityImage } from '../community/prepareCommunityImage';
import { SafetyReportButton } from '../community/SafetyReportButton';

type Story = {
  id: string;
  authorId: string;
  authorAlias: string;
  body: string;
  mediaId: string | null;
  createdAt: string;
  expiresAt: number;
};

type Props = { currentMemberId: string; currentAlias: string };

export function StoriesBar({ currentMemberId, currentAlias }: Props) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState('');
  const [image, setImage] = useState<PreparedCommunityImage | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [viewer, setViewer] = useState<Story | null>(null);

  async function loadStories() {
    setLoading(true);
    setError('');
    try {
      const result = await request<{ stories: Story[] }>('stories');
      setStories(result.stories || []);
    } catch (cause) {
      setError(messageOf(cause, 'No se pudieron cargar las historias.'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadStories(); }, []);

  useEffect(() => {
    return () => { if (image?.previewUrl) URL.revokeObjectURL(image.previewUrl); };
  }, [image]);

  const grouped = useMemo(() => {
    const groups = new Map<string, Story[]>();
    for (const story of stories) {
      const group = groups.get(story.authorId) || [];
      group.push(story);
      groups.set(story.authorId, group);
    }
    return [...groups.entries()].map(([authorId, items]) => ({
      authorId, alias: items[0].authorAlias, latest: items[0], items
    })).sort((a, b) => Number(b.authorId === currentMemberId) - Number(a.authorId === currentMemberId));
  }, [stories, currentMemberId]);

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setPreparing(true); setError('');
    try { setImage(await prepareCommunityImage(file)); }
    catch (cause) { setError(messageOf(cause, 'No se pudo preparar la imagen.')); }
    finally { setPreparing(false); }
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim() && !image) return;
    setBusy(true); setError('');
    try {
      await request('story', 'POST', { body: draft.trim(), mime: image?.mime, data: image?.data });
      setDraft('');
      setImage(null);
      setCreating(false);
      try { await loadStories(); }
      catch { setError('Tu historia se publicó, pero no se pudo actualizar la lista.'); }
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo publicar la historia.'));
    } finally { setBusy(false); }
  }

  const activeStories = viewer ? grouped.find(group => group.authorId === viewer.authorId)?.items || [] : [];
  const currentIndex = viewer ? activeStories.findIndex(item => item.id === viewer.id) : -1;
  const moveViewer = (direction: number) => {
    const next = activeStories[currentIndex + direction];
    if (next) setViewer(next);
    else setViewer(null);
  };

  return (
    <section className="tc-stories" aria-label="Historias de la comunidad">
      <div className="tc-stories__heading"><div><span className="tc-eyebrow">LO QUE SE ESTÁ MOVIENDO</span><h2>Historias</h2></div><span>Fotos, planes y calenturas por 24 horas</span></div>
      <div className="tc-stories__rail">
        <button type="button" className="tc-story-add" onClick={() => { setError(''); setCreating(true); }}>
          <span className="tc-story-add__ring"><Plus size={22} /></span><span>Tu historia</span>
        </button>
        {grouped.filter(group => group.authorId === currentMemberId).map(group => <button type="button" className="tc-story-person" key={group.authorId} onClick={() => setViewer(group.latest)}><span className="tc-story-person__ring tc-story-person__ring--mine"><span>{currentAlias.slice(0, 1).toUpperCase()}</span></span><span>Tus historias</span></button>)}
        {loading ? <span className="tc-stories__hint">Cargando historias…</span> : grouped.filter(group => group.authorId !== currentMemberId).map(group => (
          <button type="button" className="tc-story-person" key={group.authorId} onClick={() => setViewer(group.latest)}>
            <span className="tc-story-person__ring"><span>{group.alias.slice(0, 1).toUpperCase()}</span></span>
            <span>{group.alias}</span>
          </button>
        ))}
        {!loading && grouped.length === 0 && <span className="tc-stories__hint">Una mirada, una idea, un instante. Comparte solo lo que quieras dejar ver.</span>}
      </div>
      {error && <div className="tc-recovery tc-stories__error" role="alert"><p className="tc-form-error">{error}</p><button type="button" onClick={() => void loadStories()} disabled={loading}>Reintentar</button></div>}

      {creating && <div className="tc-story-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget && !busy) setCreating(false); }}>
        <section className="tc-story-compose" role="dialog" aria-modal="true" aria-labelledby="tc-story-title">
          <header><div><span className="tc-eyebrow">TU MOMENTO</span><h2 id="tc-story-title">Muestra qué haces, qué buscas o qué plan tienes</h2></div><button type="button" onClick={() => setCreating(false)} aria-label="Cerrar" disabled={busy}><X size={20} /></button></header>
          <form onSubmit={publish}>
            <textarea value={draft} onChange={event => setDraft(event.target.value)} maxLength={420} placeholder="¿Qué tienes ganas de mostrar hoy?" />
            {image && <div className="tc-story-compose__preview"><img src={image.previewUrl} alt="Vista previa de tu historia" /><button type="button" onClick={() => setImage(null)} aria-label="Quitar imagen"><X size={16} /></button></div>}
            <div className="tc-story-compose__footer"><label className="tc-image-picker"><ImagePlus size={17} /><span>{preparing ? 'Preparando…' : 'Subir foto'}</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseImage} disabled={preparing || busy} /></label><span>{draft.length}/420</span><button className="tc-primary-button tc-primary-button--small" type="submit" disabled={busy || preparing || (!draft.trim() && !image)}><Send size={15} /> {busy ? 'Publicando…' : 'Compartir'}</button></div>
          </form>
          <p>Tu historia estará visible para miembros activos durante 24 horas. Publica solo fotos propias o autorizadas.</p>
        </section>
      </div>}

      {viewer && <div className="tc-story-overlay tc-story-overlay--viewer" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setViewer(null); }}>
        <section className="tc-story-viewer" role="dialog" aria-modal="true" aria-label={'Historia de ' + viewer.authorAlias}>
          <div className="tc-story-viewer__top"><div><strong>{viewer.authorAlias}</strong><span><Clock3 size={13} /> 24 horas</span></div><div className="tc-story-viewer__controls">{viewer.authorId !== currentMemberId && <SafetyReportButton type="story" id={viewer.id} compact />}<button type="button" onClick={() => setViewer(null)} aria-label="Cerrar historia"><X size={21} /></button></div></div>
          <div className="tc-story-viewer__content">
            {viewer.mediaId && <img src={'/api/community?action=media&id=' + encodeURIComponent(viewer.mediaId) + '&storyId=' + encodeURIComponent(viewer.id)} alt="Imagen de la historia" />}
            {viewer.body && <p>{viewer.body}</p>}
          </div>
          {activeStories.length > 1 && <div className="tc-story-viewer__nav"><button type="button" onClick={() => moveViewer(-1)} disabled={currentIndex <= 0} aria-label="Historia anterior"><ChevronLeft size={22} /></button><span>{currentIndex + 1} / {activeStories.length}</span><button type="button" onClick={() => moveViewer(1)} disabled={currentIndex >= activeStories.length - 1} aria-label="Siguiente historia"><ChevronRight size={22} /></button></div>}
        </section>
      </div>}
    </section>
  );
}
