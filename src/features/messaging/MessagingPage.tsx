import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { LivingSplash } from '../community/LivingSplash';
import { ArrowLeft, LoaderCircle, MessageCircle, Search, Send, UserRound, Users } from 'lucide-react';
import { messageOf, request } from '../../app/api';
import type { Member } from '../../app/types';
import { SafetyReportButton } from '../community/SafetyReportButton';

type MessageItem = { id: string; fromId: string; toId: string; body: string; createdAt: string };
type Thread = { memberId: string; alias: string; messages: MessageItem[] };
type ContactRequest = { id: string; memberId: string; alias: string; city: string; createdAt: string };
type Contact = Pick<Member, 'id' | 'alias' | 'city' | 'hasAvatar'>;
type Props = { currentMemberId: string; initialContact?: Contact | null };

export function MessagingPage({ currentMemberId, initialContact }: Props) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [incomingRequests, setIncomingRequests] = useState<ContactRequest[]>([]);
  const [outgoingRequests, setOutgoingRequests] = useState<ContactRequest[]>([]);
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState('');
  const [draftContact, setDraftContact] = useState<Contact | null>(null);
  const [body, setBody] = useState('');
  const [search, setSearch] = useState('');
  const [contactMode, setContactMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadInbox = useCallback(async () => {
    const [inbox, requests] = await Promise.all([
      request<{ threads: Thread[] }>('inbox'),
      request<{ incoming: ContactRequest[]; outgoing: ContactRequest[]; connectedIds: string[] }>('contact-requests')
    ]);
    setThreads(inbox.threads || []);
    setIncomingRequests(requests.incoming || []);
    setOutgoingRequests(requests.outgoing || []);
    setConnectedIds(requests.connectedIds || []);
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError('');
    const [inbox, directory, requests] = await Promise.allSettled([
      request<{ threads: Thread[] }>('inbox'),
      request<{ members: Contact[] }>('members'),
      request<{ incoming: ContactRequest[]; outgoing: ContactRequest[]; connectedIds: string[] }>('contact-requests')
    ]);
    const errors: string[] = [];
    if (inbox.status === 'fulfilled') setThreads(inbox.value.threads || []);
    else errors.push('No se pudo cargar la bandeja de mensajes.');
    if (directory.status === 'fulfilled') setContacts(directory.value.members || []);
    else errors.push('No se pudo cargar el directorio para iniciar conversaciones.');
    if (requests.status === 'fulfilled') {
      setIncomingRequests(requests.value.incoming || []);
      setOutgoingRequests(requests.value.outgoing || []);
      setConnectedIds(requests.value.connectedIds || []);
    } else errors.push('No se pudieron cargar las solicitudes de contacto.');
    setError(errors.join(' '));
    setLoading(false);
  }, []);

  useEffect(() => { void loadInitial(); }, [loadInitial]);

  useEffect(() => {
    if (!initialContact) return;
    setDraftContact(initialContact);
    setActiveId(initialContact.id);
    setContactMode(false);
    setSearch('');
    setError('');
    setNotice('');
  }, [initialContact]);

  const activeThread = useMemo(() => {
    const existing = threads.find(thread => thread.memberId === activeId);
    if (existing) return existing;
    return draftContact && draftContact.id === activeId
      ? { memberId: draftContact.id, alias: draftContact.alias, messages: [] }
      : null;
  }, [threads, activeId, draftContact]);

  const visibleThreads = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('es');
    return threads.filter(thread => !query || thread.alias.toLocaleLowerCase('es').includes(query));
  }, [threads, search]);

  const visibleContacts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('es');
    return contacts.filter(contact => !query || [contact.alias, contact.city].join(' ').toLocaleLowerCase('es').includes(query));
  }, [contacts, search]);

  function startConversation(contact: Contact) {
    setActiveId(contact.id);
    setDraftContact(contact);
    setContactMode(false);
    setSearch('');
    setError('');
    setNotice('');
  }

  async function requestContact(contact: Contact) {
    if (outgoingRequests.some(item => item.memberId === contact.id)) return;
    setSending(true); setError(''); setNotice('');
    try {
      await request('request-contact', 'POST', { toId: contact.id });
      setOutgoingRequests(current => [...current, { id: `${currentMemberId}--${contact.id}`, memberId: contact.id, alias: contact.alias, city: contact.city || '', createdAt: new Date().toISOString() }]);
      setNotice(`Solicitud enviada a ${contact.alias}. Podrás escribir cuando acepte.`);
    } catch (cause) { setError(messageOf(cause, 'No se pudo enviar la solicitud.')); }
    finally { setSending(false); }
  }

  async function respondToRequest(contact: ContactRequest, decision: 'accept' | 'decline') {
    setSending(true); setError(''); setNotice('');
    try {
      await request('respond-contact-request', 'POST', { fromId: contact.memberId, decision });
      setIncomingRequests(current => current.filter(item => item.memberId !== contact.memberId));
      if (decision === 'accept') {
        setConnectedIds(current => current.includes(contact.memberId) ? current : [...current, contact.memberId]);
        setActiveId(contact.memberId);
        setDraftContact({ id: contact.memberId, alias: contact.alias, city: contact.city, hasAvatar: false });
        setNotice(`Ahora puedes conversar con ${contact.alias}.`);
      } else setNotice('Solicitud rechazada.');
      await loadInbox();
    } catch (cause) { setError(messageOf(cause, 'No se pudo responder la solicitud.')); }
    finally { setSending(false); }
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = body.trim();
    if (!activeThread || !message || sending) return;
    setSending(true); setError(''); setNotice('');
    try {
      await request('message', 'POST', { toId: activeThread.memberId, body: message });
      setBody('');
      setNotice('Mensaje enviado.');
      try {
        await loadInbox();
        setDraftContact(null);
      } catch {
        setError('El mensaje se envió, pero no se pudo actualizar la bandeja. Vuelve a cargar Mensajes.');
      }
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo enviar el mensaje.'));
    } finally { setSending(false); }
  }

  function formatTime(value: string) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('es-CL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
  }

  return (
    <section className="tc-messaging">
      <LivingSplash variant="messages" eyebrow="MENSAJES · COQUETEO · ENCUENTROS" title="Hablar," highlight="con ganas." description="¿Viste a alguien que te tinca? Escríbele, coquetea y propón un plan. Si no hay interés, respeta el silencio." compact />
      {error && <div className="tc-recovery" role="alert"><p className="tc-form-error">{error}</p><button type="button" onClick={() => void loadInitial()} disabled={loading}>Reintentar carga</button></div>}
      {notice && <p className="tc-success-message" role="status">{notice}</p>}
      <div className="tc-messaging__workspace">
        <aside className={activeThread ? 'tc-inbox tc-inbox--compact' : 'tc-inbox'}>
          <div className="tc-inbox__header"><h2>Mensajes</h2><div><button type="button" onClick={() => void loadInitial()} disabled={loading}>Actualizar</button><button type="button" onClick={() => { setContactMode(true); setActiveId(''); setDraftContact(null); setSearch(''); }}><Users size={16} /> Nuevo</button></div></div>
          <label className="tc-inbox__search"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder={contactMode ? 'Buscar miembros' : 'Buscar conversación'} /></label>
          {!loading && !contactMode && incomingRequests.length > 0 && <section className="tc-contact-requests" aria-label="Solicitudes de contacto" aria-live="polite"><h3>Solicitudes recibidas</h3>{incomingRequests.map(item => <div className="tc-contact-request-row" key={item.id}><span><strong>{item.alias}</strong><small>{item.city || 'Miembro de THE CIRCLE'}</small></span><div><button type="button" onClick={() => void respondToRequest(item, 'accept')} disabled={sending}>Aceptar</button><button type="button" onClick={() => void respondToRequest(item, 'decline')} disabled={sending}>Rechazar</button></div></div>)}</section>}
          {!loading && !contactMode && outgoingRequests.length > 0 && <p className="tc-contact-pending" aria-live="polite">Solicitudes pendientes: {outgoingRequests.map(item => item.alias).join(', ')}</p>}
          {loading ? <div className="tc-discovery__loading"><LoaderCircle className="tc-spin" /> Cargando…</div> : contactMode ? (
            <div className="tc-inbox__list">
              {visibleContacts.map(contact => <button type="button" className="tc-thread-row" key={contact.id} onClick={() => startConversation(contact)}><span className="tc-thread-row__avatar">{contact.hasAvatar ? <img src={`/api/community?action=avatar&memberId=${encodeURIComponent(contact.id)}`} alt="" /> : <UserRound size={18} />}</span><span><strong>{contact.alias}</strong><small>{contact.city || 'Miembro de THE CIRCLE'}</small></span></button>)}
              {visibleContacts.length === 0 && <p className="tc-inbox__empty">No hay miembros que coincidan con tu búsqueda.</p>}
            </div>
          ) : (
            <div className="tc-inbox__list">
              {visibleThreads.map(thread => <button type="button" className={activeId === thread.memberId ? 'tc-thread-row is-active' : 'tc-thread-row'} key={thread.memberId} onClick={() => { setActiveId(thread.memberId); setDraftContact(null); setNotice(''); }}><span className="tc-thread-row__avatar"><UserRound size={18} /></span><span><strong>{thread.alias}</strong><small>{thread.messages[thread.messages.length - 1]?.body || 'Conversación'}</small></span><time>{thread.messages.length ? formatTime(thread.messages[thread.messages.length - 1].createdAt) : ''}</time></button>)}
              {visibleThreads.length === 0 && <p className="tc-inbox__empty">Todavía no tienes conversaciones. Puedes iniciar una desde «Nuevo».</p>}
            </div>
          )}
        </aside>
        <div className={activeThread ? 'tc-chat tc-chat--active' : 'tc-chat'}>
          {activeThread ? (
            <>
              <header className="tc-chat__header"><button className="tc-chat__back" type="button" onClick={() => { setActiveId(''); setDraftContact(null); }} aria-label="Volver a conversaciones"><ArrowLeft size={18} /></button><span className="tc-thread-row__avatar"><UserRound size={18} /></span><div><strong>{activeThread.alias}</strong><small>Conversación privada</small></div></header>
              <div className="tc-chat__messages">
                {activeThread.messages.length === 0 ? <div className="tc-chat__empty"><MessageCircle size={25} /><h3>Parte con algo más que un hola.</h3><p>Dile qué te llamó la atención y qué te gustaría hacer. Sin insistir si no hay respuesta.</p></div> : activeThread.messages.map(item => <div className={item.fromId === currentMemberId ? 'tc-message tc-message--mine' : 'tc-message'} key={item.id}><p>{item.body}</p><time>{formatTime(item.createdAt)}</time>{item.fromId !== currentMemberId && <SafetyReportButton type="message" id={item.id} compact />}</div>)}
              </div>
              {connectedIds.includes(activeThread.memberId) ? <form className="tc-chat__composer" onSubmit={sendMessage}><textarea value={body} onChange={event => setBody(event.target.value)} maxLength={1200} rows={2} placeholder="Escribe un mensaje…" /><button type="submit" disabled={sending || !body.trim()} aria-label="Enviar mensaje">{sending ? <LoaderCircle className="tc-spin" size={18} /> : <Send size={18} />}</button></form> : <div className="tc-contact-request"><p>Para cuidar la privacidad, primero necesitas el consentimiento de esta persona. Aceptar habilita mensajes privados; bloquear revoca ese permiso.</p><button type="button" className="tc-primary-button tc-primary-button--small" disabled={sending || outgoingRequests.some(item => item.memberId === activeThread.memberId)} onClick={() => void requestContact({ id: activeThread.memberId, alias: activeThread.alias, city: draftContact?.city || "", hasAvatar: false })}>{sending ? "Enviando…" : outgoingRequests.some(item => item.memberId === activeThread.memberId) ? "Solicitud pendiente" : "Solicitar permiso para conversar"}</button></div>}
            </>
          ) : <div className="tc-chat__empty tc-chat__empty--welcome"><MessageCircle size={30} /><h3>De un mensaje puede salir un buen encuentro.</h3><p>Escribe a alguien del directorio, retoma un coqueteo o propón juntarse. Todo empieza con interés mutuo.</p></div>}
        </div>
      </div>
      <p className="tc-messaging__privacy"><span>Privacidad y acuerdos</span> El bloqueo corta el contacto entre cuentas. Comparte datos personales solo cuando quieras y exista confianza y consentimiento.</p>
    </section>
  );
}
