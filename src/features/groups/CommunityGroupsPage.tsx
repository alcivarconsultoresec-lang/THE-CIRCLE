import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, LockKeyhole, Plus, Users, X } from 'lucide-react';
import { messageOf, request } from '../../app/api';
import type { Post } from '../../app/types';

type Group = { id:string; name:string; description:string; rules:string; joinMode:'open'|'approval'; createdBy:string; createdByAlias:string; createdAt:string; memberCount:number; role:string|null; membershipStatus:'member'|'pending'|'none' };
type GroupRequest = { memberId:string; alias:string; createdAt:string };
type Props = { memberId:string; memberAlias:string };

export function CommunityGroupsPage({ memberId, memberAlias }: Props) {
  const [groups,setGroups]=useState<Group[]>([]);
  const [selected,setSelected]=useState<Group|null>(null);
  const [posts,setPosts]=useState<Post[]>([]);
  const [requests,setRequests]=useState<GroupRequest[]>([]);
  const [showCreate,setShowCreate]=useState(false);
  const [name,setName]=useState('');
  const [description,setDescription]=useState('');
  const [rules,setRules]=useState('Respeta los límites y acuerdos de cada persona. No compartas datos ni imágenes de terceros sin autorización.\nNo presiones, acoses ni envíes contenido sexual no solicitado.');
  const [joinMode,setJoinMode]=useState<'open'|'approval'>('approval');
  const [draft,setDraft]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  const loadGroups=useCallback(async()=>{const result=await request<{groups:Group[]}>('groups');setGroups(result.groups||[]);},[]);
  const loadGroup=useCallback(async(group:Group)=>{setSelected(group);setError('');setPosts([]);if(group.membershipStatus!=='member')return;const result=await request<{posts:Post[]}>('feed','GET',undefined,{groupId:group.id});setPosts(result.posts||[]);if(group.role==='owner'||group.role==='moderator'){const queue=await request<{requests:GroupRequest[]}>('group-requests','GET',undefined,{groupId:group.id});setRequests(queue.requests||[]);}else setRequests([]);},[]);
  useEffect(()=>{loadGroups().catch(cause=>setError(messageOf(cause,'No se pudieron cargar las comunidades.')));},[loadGroups]);

  async function createGroup(event:FormEvent){event.preventDefault();setBusy(true);setError('');try{await request('group-create','POST',{name,description,rules,joinMode});setName('');setDescription('');setShowCreate(false);setNotice('Comunidad creada. Ya puedes abrir su primera conversación.');await loadGroups();}catch(cause){setError(messageOf(cause,'No se pudo crear la comunidad.'));}finally{setBusy(false);}}
  async function joinGroup(group:Group){setBusy(true);setError('');try{const result=await request<{status:string}>('group-join','POST',{groupId:group.id});setNotice(result.status==='member'?'Ya formas parte de esta comunidad.':'Solicitud enviada. La persona responsable deberá aprobar tu ingreso.');await loadGroups();const updated=(await request<{groups:Group[]}>('groups')).groups.find(item=>item.id===group.id);if(updated)await loadGroup(updated);}catch(cause){setError(messageOf(cause,'No se pudo solicitar el ingreso.'));}finally{setBusy(false);}}
  async function leaveGroup(){if(!selected)return;if(!window.confirm('¿Quieres salir de esta comunidad?'))return;setBusy(true);setError('');try{await request('group-leave','POST',{groupId:selected.id});setSelected(null);setRequests([]);await loadGroups();setNotice('Has salido de la comunidad.');}catch(cause){setError(messageOf(cause,'No se pudo salir de la comunidad.'));}finally{setBusy(false);}}
  async function publish(event:FormEvent){event.preventDefault();if(!selected||!draft.trim())return;setBusy(true);setError('');try{await request('post','POST',{category:'conversacion',body:draft.trim(),groupId:selected.id});setDraft('');const result=await request<{posts:Post[]}>('feed','GET',undefined,{groupId:selected.id});setPosts(result.posts||[]);}catch(cause){setError(messageOf(cause,'No se pudo publicar.'));}finally{setBusy(false);}}
  async function respond(memberIdToReview:string,decision:'approve'|'decline'){if(!selected)return;setBusy(true);setError('');try{await request('group-request-response','POST',{groupId:selected.id,memberId:memberIdToReview,decision});const queue=await request<{requests:GroupRequest[]}>('group-requests','GET',undefined,{groupId:selected.id});setRequests(queue.requests||[]);await loadGroups();}catch(cause){setError(messageOf(cause,'No se pudo resolver la solicitud.'));}finally{setBusy(false);}}

  return <section className="tc-groups">
    <header className="tc-groups__intro"><span className="tc-eyebrow">THE CIRCLE · COMUNIDADES</span><h1>Encuentra tu<br/><em>propio círculo.</em></h1><p>Espacios creados por miembros alrededor de intereses compartidos. Cada comunidad tiene sus propias reglas, responsables y conversaciones; los grupos con aprobación controlan quién entra y quién puede leer sus publicaciones.</p></header>
    {error&&<p className="tc-form-error" role="alert">{error}</p>}{notice&&<p className="tc-success-message" role="status">{notice}</p>}
    {selected ? <div className="tc-group-detail">
      <button type="button" className="tc-text-button" onClick={()=>{setSelected(null);setRequests([]);setNotice('');}}><ArrowLeft size={16}/> Todas las comunidades</button>
      <div className="tc-group-detail__top"><div><span className="tc-eyebrow">COMUNIDAD · {selected.joinMode==='approval'?'INGRESO CON APROBACIÓN':'INGRESO ABIERTO'}</span><h2>{selected.name}</h2><p>{selected.description}</p><div className="tc-group-card__meta"><span><Users size={14} style={{display:'inline',verticalAlign:'middle'}}/> {selected.memberCount} miembros</span><span>Creada por {selected.createdByAlias}</span></div></div><span className="tc-group-tag">{selected.role==='owner'?'Responsable':selected.role==='moderator'?'Moderación':'Miembro'}</span></div>
      <h3>Reglas de convivencia</h3><div className="tc-group-rules">{selected.rules}</div>
      {selected.membershipStatus==='member' ? <>
        {(selected.role==='owner'||selected.role==='moderator')&&<div className="tc-group-requests"><strong>Solicitudes de ingreso ({requests.length})</strong>{requests.length===0?<p>No hay solicitudes pendientes.</p>:requests.map(item=><div className="tc-group-requests__item" key={item.memberId}><span>{item.alias}</span><div><button type="button" disabled={busy} onClick={()=>respond(item.memberId,'approve')}><Check size={14}/> Aprobar</button><button type="button" disabled={busy} onClick={()=>respond(item.memberId,'decline')}><X size={14}/> Rechazar</button></div></div>)}</div>}
        <form className="tc-group-post-form" onSubmit={publish}><label htmlFor="tc-group-post">Publicar dentro de {selected.name}</label><textarea id="tc-group-post" value={draft} onChange={event=>setDraft(event.target.value)} maxLength={2400} placeholder="Abre una conversación para este grupo…"/><button className="tc-primary-button tc-primary-button--small" disabled={busy||draft.trim().length<2}>Publicar en la comunidad</button></form>
        <div className="tc-feed">{posts.length===0?<div className="tc-empty-state"><h3>Esta comunidad empieza aquí.</h3><p>Abre la primera conversación para sus miembros.</p></div>:posts.map(post=><article className="tc-group-post" key={post.id}><div className="tc-group-post__meta">{post.authorAlias} · {new Intl.DateTimeFormat('es-CL',{dateStyle:'medium'}).format(new Date(post.createdAt))}</div><p className="tc-post__body">{post.body}</p>{post.mediaId&&<span>Publicación con imagen disponible en el feed.</span>}</article>)}</div>
        {selected.role!=='owner'&&<button type="button" className="tc-text-button" disabled={busy} onClick={leaveGroup}>Salir de esta comunidad</button>}
      </>:<div className="tc-empty-state"><LockKeyhole size={22}/><h3>{selected.membershipStatus==='pending'?'Tu solicitud está pendiente':'Únete para entrar'}</h3><p>{selected.membershipStatus==='pending'?'La persona responsable revisará tu solicitud.':'Las publicaciones y conversaciones solo son visibles para miembros.'}</p>{selected.membershipStatus==='none'&&<button type="button" className="tc-primary-button" disabled={busy} onClick={()=>joinGroup(selected)}>{selected.joinMode==='approval'?'Solicitar ingreso':'Unirme a la comunidad'}</button>}</div>}
    </div> : <>
      <div className="tc-groups__toolbar"><span>{groups.length} comunidades activas</span><button className="tc-primary-button tc-primary-button--small" type="button" onClick={()=>setShowCreate(value=>!value)}><Plus size={16}/> Crear comunidad</button></div>
      {showCreate&&<div className="tc-group-create"><h2>Crear una comunidad</h2><form onSubmit={createGroup}><label>Nombre<input value={name} onChange={event=>setName(event.target.value)} maxLength={64} required minLength={3}/></label><label>Descripción<textarea value={description} onChange={event=>setDescription(event.target.value)} minLength={30} maxLength={500} required placeholder="¿Qué reúne a las personas de este espacio?"/></label><label>Reglas<textarea value={rules} onChange={event=>setRules(event.target.value)} minLength={20} maxLength={1200} required/></label><label>Ingreso<select value={joinMode} onChange={event=>setJoinMode(event.target.value as 'open'|'approval')}><option value="approval">Con aprobación de responsables</option><option value="open">Abierto para miembros</option></select></label><div><button className="tc-primary-button tc-primary-button--small" disabled={busy}>Crear comunidad</button><button type="button" className="tc-text-button" onClick={()=>setShowCreate(false)}>Cancelar</button></div></form></div>}
      {groups.length===0?<div className="tc-empty-state"><h3>Todavía no hay comunidades.</h3><p>Crea el primer espacio temático e invita a otras personas a participar.</p></div>:<div className="tc-groups__grid">{groups.map(group=><article className="tc-group-card" key={group.id}><div className="tc-group-card__meta"><span>{group.joinMode==='approval'?'Ingreso con aprobación':'Ingreso abierto'}</span><span>{group.memberCount} miembros</span></div><h2>{group.name}</h2><p>{group.description}</p><div className="tc-group-card__actions"><button type="button" onClick={()=>loadGroup(group).catch(cause=>setError(messageOf(cause,'No se pudo abrir la comunidad.')))}>{group.membershipStatus==='member'?'Entrar':'Ver comunidad'}</button>{group.membershipStatus==='pending'?<span className="tc-group-tag">Solicitud pendiente</span>:group.membershipStatus==='member'?<span className="tc-group-tag">{group.role==='owner'?'Responsable':'Miembro'}</span>:<button type="button" onClick={()=>joinGroup(group)} disabled={busy}>{group.joinMode==='approval'?'Solicitar ingreso':'Unirme'}</button>}</div></article>)}</div>}
    </>}
  </section>;
}
