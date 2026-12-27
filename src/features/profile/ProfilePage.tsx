import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { LivingSplash } from '../community/LivingSplash';
import { Camera, Check, Circle, CircleCheck, LoaderCircle, Save, ShieldCheck, UserRound, Trash2 } from 'lucide-react';
import { messageOf, request } from '../../app/api';
import type { Member } from '../../app/types';

type Props = { member: Member; onUpdated: (member: Member) => void; onDeleted: () => void };
type ProfileResponse = { member: Member };

async function prepareAvatar(file: File): Promise<{ mime: string; data: string }> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Elige una imagen JPG, PNG o WebP.');
  }
  const source = await new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo abrir la imagen.')); };
    image.src = url;
  });
  const scale = Math.min(1, 900 / Math.max(source.width, source.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(source.width * scale));
  canvas.height = Math.max(1, Math.round(source.height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No se pudo procesar la imagen.');
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  let quality = 0.82;
  let blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', quality));
  while (blob && blob.size > 350 * 1024 && quality > 0.38) {
    quality = Math.max(0.38, quality - 0.08);
    blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', quality));
  }
  if (!blob || blob.size > 1_500_000) throw new Error('La imagen sigue siendo demasiado pesada. Prueba con otra foto.');
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.readAsDataURL(blob);
  });
  return { mime: 'image/webp', data };
}

export function ProfilePage({ member, onUpdated, onDeleted }: Props) {
  const [alias, setAlias] = useState(member.alias || '');
  const [bio, setBio] = useState(member.bio || '');
  const [city, setCity] = useState(member.city || '');
  const [interests, setInterests] = useState((member.interests || []).join(', '));
  const [desires, setDesires] = useState(member.desires || '');
  const [boundaries, setBoundaries] = useState(member.boundaries || '');
  const [showDesires, setShowDesires] = useState(Boolean(member.showDesires));
  const [showBoundaries, setShowBoundaries] = useState(Boolean(member.showBoundaries));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [avatarVersion, setAvatarVersion] = useState(0);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [deletePhrase, setDeletePhrase] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    setAlias(member.alias || '');
    setBio(member.bio || '');
    setCity(member.city || '');
    setInterests((member.interests || []).join(', '));
    setDesires(member.desires || '');
    setBoundaries(member.boundaries || '');
    setShowDesires(Boolean(member.showDesires));
    setShowBoundaries(Boolean(member.showBoundaries));
  }, [member]);

  const completionItems = [
    { label: 'Alias público', done: alias.trim().length >= 2 },
    { label: 'Ciudad', done: Boolean(city.trim()) },
    { label: 'Presentación', done: Boolean(bio.trim()) },
    { label: 'Intereses', done: Boolean(interests.split(',').some(item => item.trim())) },
    { label: 'Foto de perfil', done: Boolean(member.hasAvatar) }
  ];
  const completion = Math.round(completionItems.filter(item => item.done).length / completionItems.length * 100);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError(''); setNotice('');
    try {
      const result = await request<ProfileResponse>('profile', 'PATCH', {
        alias, bio, city,
        interests: interests.split(',').map(item => item.trim()).filter(Boolean).slice(0, 12),
        desires, boundaries, showDesires, showBoundaries
      });
      onUpdated(result.member);
      setNotice('Tu perfil se ha actualizado.');
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo guardar el perfil.'));
    } finally { setSaving(false); }
  }

  async function deleteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (deletePhrase !== 'ELIMINAR' || deleting) return;
    setDeleting(true); setDeleteError('');
    try {
      await request('delete-account', 'POST', {});
      onDeleted();
    } catch (cause) {
      setDeleteError(messageOf(cause, 'No se pudo completar la eliminación.'));
      setDeleting(false);
    }
  }

  async function uploadAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploading(true); setError(''); setNotice('');
    try {
      const image = await prepareAvatar(file);
      await request('avatar', 'POST', image);
      onUpdated({ ...member, hasAvatar: true });
      setAvatarFailed(false);
      setAvatarVersion(value => value + 1);
      setNotice('Tu foto de perfil está actualizada.');
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo actualizar la foto.'));
    } finally { setUploading(false); }
  }

  return (
    <section className="tc-profile">
      <LivingSplash variant="profile" eyebrow="TU ESPACIO PERSONAL" title="Tu perfil," highlight="tu lado más personal." description="Cuéntales quién eres, qué te atrae y qué buscas compartir en THE CIRCLE. Tú eliges cuánto mostrar." compact />
      <div className="tc-profile__identity">
        <div className="tc-profile__avatar">
          {member.hasAvatar && !avatarFailed
            ? <img src={`/api/community?action=avatar&v=${avatarVersion}`} alt="Tu foto de perfil" onError={() => setAvatarFailed(true)} />
            : <span>{member.alias.slice(0, 1).toUpperCase() || <UserRound size={30} />}</span>}
          <label className="tc-profile__camera" title="Cambiar foto">
            {uploading ? <LoaderCircle size={17} className="tc-spin" /> : <Camera size={17} />}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadAvatar} disabled={uploading} />
          </label>
        </div>
        <div><strong>{member.alias}</strong><span>{member.city || 'Ubicación no compartida'}</span><small>Foto privada para miembros con acceso a tu perfil.</small></div>
      </div>
      <div className="tc-profile-progress" aria-label={`Perfil completado al ${completion}%`}>
        <div className="tc-profile-progress__heading"><div><span className="tc-eyebrow">TU PERFIL</span><strong>{completion}% completo</strong></div><span>Comparte a tu ritmo</span></div>
        <div className="tc-profile-progress__track"><span style={{ width: `${completion}%` }} /></div>
        <ul>{completionItems.map(item => <li key={item.label}>{item.done ? <CircleCheck size={16} /> : <Circle size={16} />}<span>{item.label}</span></li>)}</ul>
      </div>
      <form className="tc-profile__form" onSubmit={save}>
        <div className="tc-profile__section-title"><h2>Presentación</h2><span>Lo esencial para reconocerte</span></div>
        <label className="tc-profile__field">Alias público<input value={alias} onChange={e => setAlias(e.target.value)} minLength={2} maxLength={48} required /></label>
        <label className="tc-profile__field">Ciudad<input value={city} onChange={e => setCity(e.target.value)} maxLength={80} placeholder="Santiago" /></label>
        <label className="tc-profile__field">Sobre mí<textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={280} rows={3} placeholder="Preséntate. ¿Qué te trae por aquí y qué te gustaría encontrar?" /></label>
        <label className="tc-profile__field">Mis intereses separados por comas<input value={interests} onChange={e => setInterests(e.target.value)} placeholder="Swinging, encuentros, fantasías, parejas, curiosidad…" /></label>
        <div className="tc-profile__section-title"><h2>Privacidad y preferencias</h2><span>Tú decides qué mostrar</span></div>
        <label className="tc-profile__field">Lo que busco<textarea value={desires} onChange={e => setDesires(e.target.value)} maxLength={500} rows={3} placeholder="¿Qué te atrae? ¿Qué ambiente, experiencias o dinámicas te interesan?" /></label>
        <label className="tc-profile__toggle"><input type="checkbox" checked={showDesires} onChange={e => setShowDesires(e.target.checked)} /><span><strong>Mostrar mis intereses personales</strong><small>Solo se mostrarán en tu perfil si activas esta opción.</small></span></label>
        <label className="tc-profile__field">Mis límites y acuerdos<textarea value={boundaries} onChange={e => setBoundaries(e.target.value)} maxLength={500} rows={3} placeholder="Límites, acuerdos o formas de relacionarte que consideras importantes." /></label>
        <label className="tc-profile__toggle"><input type="checkbox" checked={showBoundaries} onChange={e => setShowBoundaries(e.target.checked)} /><span><strong>Mostrar mis límites y acuerdos</strong><small>Desactivado por defecto. Tú eliges si hacerlos visibles.</small></span></label>
        <div className="tc-profile__privacy-note"><ShieldCheck size={19} /><p>Los campos personales permanecen ocultos en otros perfiles mientras no actives su visibilidad. No incluyas datos de contacto privados en tu presentación.</p></div>
        {error && <p className="tc-form-error" role="alert">{error}</p>}
        {notice && <p className="tc-success-message" role="status"><Check size={16} /> {notice}</p>}
        <button className="tc-primary-button" type="submit" disabled={saving || uploading}><Save size={17} />{saving ? 'Guardando…' : 'Guardar cambios'}</button>
      </form>
      <section className="tc-profile-delete" aria-labelledby="tc-profile-delete-title">
        <span className="tc-eyebrow">CONTROL DE TU CUENTA</span>
        <h2 id="tc-profile-delete-title">Eliminar mi cuenta</h2>
        <p>Esta acción elimina tu perfil, credenciales, publicaciones, mensajes, comentarios, reacciones, solicitudes de contacto y archivos asociados. No se puede deshacer.</p>
        <form onSubmit={deleteAccount}>
          <label htmlFor="tc-delete-confirm">Escribe ELIMINAR para confirmar</label>
          <input id="tc-delete-confirm" value={deletePhrase} onChange={event => setDeletePhrase(event.target.value)} autoComplete="off" disabled={deleting} />
          {deleteError && <p className="tc-form-error" role="alert">{deleteError}</p>}
          <button className="tc-danger-button" type="submit" disabled={deleting || deletePhrase !== 'ELIMINAR'}><Trash2 size={17} />{deleting ? 'Eliminando cuenta…' : 'Eliminar definitivamente'}</button>
        </form>
      </section>
    </section>
  );
}
