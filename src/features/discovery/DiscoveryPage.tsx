import { useCallback, useEffect, useMemo, useState } from 'react';
import { LivingSplash } from '../community/LivingSplash';
import { ArrowLeft, Ban, LoaderCircle, Search, ShieldCheck, UserRound, Users, UserCheck, MessageCircle } from 'lucide-react';
import { messageOf, request } from '../../app/api';
import type { Member } from '../../app/types';
import { SafetyReportButton } from '../community/SafetyReportButton';

type DirectoryMember = Pick<Member, 'id' | 'alias' | 'bio' | 'city' | 'interests' | 'desires' | 'boundaries' | 'hasAvatar'>;
type PublicProfile = DirectoryMember;
type Props = { initialProfileId?: string; onProfileClose?: () => void; onBlocked?: () => void; onMessage?: (contact: Pick<DirectoryMember, 'id' | 'alias' | 'city' | 'hasAvatar'>) => void };
export function DiscoveryPage({ initialProfileId, onProfileClose, onBlocked, onMessage }: Props) {
  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [blocked, setBlocked] = useState<DirectoryMember[]>([]);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'directory' | 'blocked'>('directory');
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadDirectory = useCallback(async () => {
    const result = await request<{ members: DirectoryMember[] }>('members');
    setMembers(result.members || []);
  }, []);

  const loadBlocked = useCallback(async () => {
    const result = await request<{ members: DirectoryMember[] }>('blocked');
    setBlocked(result.members || []);
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError('');
    const [directory, blockedResult] = await Promise.allSettled([
      request<{ members: DirectoryMember[] }>('members'),
      request<{ members: DirectoryMember[] }>('blocked')
    ]);
    const errors: string[] = [];
    if (directory.status === 'fulfilled') setMembers(directory.value.members || []);
    else errors.push('No se pudo cargar el directorio.');
    if (blockedResult.status === 'fulfilled') setBlocked(blockedResult.value.members || []);
    else errors.push('No se pudo cargar la lista de bloqueados.');
    setError(errors.join(' '));
    setLoading(false);
  }, []);

  useEffect(() => { void loadInitial(); }, [loadInitial]);
  useEffect(() => { if (initialProfileId) void openProfile(initialProfileId); }, [initialProfileId]);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('es');
    const source = view === 'directory' ? members : blocked;
    if (!query) return source;
    return source.filter(item => [item.alias, item.city, item.bio, ...(item.interests || [])].join(' ').toLocaleLowerCase('es').includes(query));
  }, [members, blocked, search, view]);

  async function openProfile(memberId: string) {
    setProfileLoading(true); setError(''); setNotice('');
    try {
      const result = await request<{ profile: PublicProfile }>('member-profile', 'GET', undefined, { id: memberId });
      setProfile(result.profile);
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo abrir este perfil.'));
    } finally { setProfileLoading(false); }
  }

  async function blockMember(memberId: string) {
    setActionBusy(true); setError(''); setNotice('');
    try {
      await request('block', 'POST', { memberId });
      setProfile(null);
      onBlocked?.();
      if (initialProfileId) onProfileClose?.();
      await Promise.all([loadDirectory(), loadBlocked()]);
      setNotice('La cuenta quedó bloqueada. Su contenido dejará de aparecer en tu experiencia.');
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo bloquear esta cuenta.'));
    } finally { setActionBusy(false); }
  }

  async function unblockMember(memberId: string) {
    setActionBusy(true); setError(''); setNotice('');
    try {
      await request('unblock', 'POST', { memberId });
      await Promise.all([loadDirectory(), loadBlocked()]);
      setNotice('La cuenta se ha desbloqueado.');
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo desbloquear esta cuenta.'));
    } finally { setActionBusy(false); }
  }

  if (profile) {
    return (
      <section className="tc-discovery">
        <button className="tc-back-link" type="button" onClick={() => { setProfile(null); if (initialProfileId) onProfileClose?.(); }}><ArrowLeft size={17} /> {initialProfileId ? 'Volver a la conversación' : 'Volver al directorio'}</button>
        <div className="tc-public-profile">
          <div className="tc-public-profile__cover" />
          <div className="tc-public-profile__identity">
            <div className="tc-public-profile__avatar">
              {profile.hasAvatar ? <img src={`/api/community?action=avatar&memberId=${encodeURIComponent(profile.id)}`} alt={`Foto de ${profile.alias}`} /> : <UserRound size={34} />}
            </div>
            <div><span className="tc-eyebrow">MIEMBRO DE THE CIRCLE</span><h1>{profile.alias}</h1><p>{profile.city || 'Ubicación no compartida'}</p></div>
          </div>
          {profile.bio && <section className="tc-public-profile__section"><h2>Sobre mí</h2><p>{profile.bio}</p></section>}
          {profile.interests?.length ? <section className="tc-public-profile__section"><h2>Intereses</h2><div className="tc-interest-tags">{profile.interests.map(item => <span key={item}>{item}</span>)}</div></section> : null}
          {profile.desires && <section className="tc-public-profile__section"><h2>Intereses personales</h2><p>{profile.desires}</p></section>}
          {profile.boundaries && <section className="tc-public-profile__section"><h2>Límites y acuerdos</h2><p>{profile.boundaries}</p></section>}
          <div className="tc-public-profile__actions"><p><ShieldCheck size={17} /> Solo ves la información que esta persona decidió compartir.</p><div className="tc-public-profile__buttons"><button type="button" className="tc-primary-button tc-primary-button--small" onClick={() => onMessage?.({ id: profile.id, alias: profile.alias, city: profile.city, hasAvatar: profile.hasAvatar })}><MessageCircle size={16} /> Enviar mensaje</button><SafetyReportButton type="profile" id={profile.id} /><button type="button" className="tc-danger-button" disabled={actionBusy} onClick={() => void blockMember(profile.id)}><Ban size={16} /> Bloquear cuenta</button></div></div>
        </div>
      </section>
    );
  }

  return (
    <section className="tc-discovery">
      <LivingSplash variant="discovery" eyebrow="SOLTEROS · PAREJAS · GENTE CON GANAS" title="Encuentra tu" highlight="próximo encuentro." description="Conoce solteros, parejas y grupos de Santiago. Mira quién busca un polvo, un trío, una fiesta, nudismo o una conexión con beneficios. Las ganas tienen que ser mutuas." />
      <div className="tc-discovery__tabs">
        <button type="button" className={view === 'directory' ? 'is-active' : ''} onClick={() => { setView('directory'); setSearch(''); setNotice(''); }}><Users size={17} /> Directorio <span>{members.length}</span></button>
        <button type="button" className={view === 'blocked' ? 'is-active' : ''} onClick={() => { setView('blocked'); setSearch(''); setNotice(''); }}><Ban size={16} /> Bloqueados <span>{blocked.length}</span></button>
      </div>
      <label className="tc-discovery__search"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar por alias, ciudad o intereses" /></label>
      {error && <div className="tc-recovery" role="alert"><p className="tc-form-error">{error}</p><button type="button" onClick={() => void loadInitial()} disabled={loading}>Reintentar carga</button></div>}
      {notice && <p className="tc-success-message" role="status">{notice}</p>}
      {loading ? <div className="tc-discovery__loading"><LoaderCircle className="tc-spin" /> Cargando miembros…</div> : filtered.length === 0 ? (
        <div className="tc-empty-state"><Users size={22} /><h3>{view === 'blocked' ? 'No tienes cuentas bloqueadas.' : 'Todavía no hay coincidencias.'}</h3><p>{view === 'blocked' ? 'Las cuentas que bloquees aparecerán aquí y podrás desbloquearlas.' : 'Prueba con otro término o vuelve más tarde.'}</p></div>
      ) : (
        <div className="tc-member-grid">
          {filtered.map(item => (
            <article className="tc-member-card" key={item.id}>
              <div className="tc-member-card__avatar">{item.hasAvatar ? <img src={`/api/community?action=avatar&memberId=${encodeURIComponent(item.id)}`} alt="" loading="lazy" /> : <UserRound size={28} />}</div>
              <div className="tc-member-card__content"><h2>{item.alias}</h2><span>{item.city || 'Ciudad no indicada'}</span>{item.bio && <p>{item.bio}</p>}{item.interests?.length ? <div className="tc-interest-tags">{item.interests.slice(0,3).map(tag => <span key={tag}>{tag}</span>)}</div> : null}</div>
              {view === 'directory'
                ? <button className="tc-member-card__action" type="button" onClick={() => void openProfile(item.id)} disabled={profileLoading}>Ver perfil</button>
                : <button className="tc-member-card__action" type="button" onClick={() => void unblockMember(item.id)} disabled={actionBusy}><UserCheck size={16} /> Desbloquear</button>}
            </article>
          ))}
        </div>
      )}
      {profileLoading && <div className="tc-discovery__loading"><LoaderCircle className="tc-spin" /> Abriendo perfil…</div>}
    </section>
  );
}
