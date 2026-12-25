import { useId, useState, type FormEvent } from 'react';
import { Flag, X } from 'lucide-react';
import { messageOf, request } from '../../app/api';

type TargetType = 'profile' | 'story' | 'message';
type Props = { type: TargetType; id: string; label?: string; compact?: boolean };

export function SafetyReportButton({ type, id, label = 'Denunciar', compact = false }: Props) {
  const dialogId = useId();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('acoso');
  const [details, setDetails] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError('');
    try {
      await request('report', 'POST', { type, id, reason: [reason, details.trim()].filter(Boolean).join(': ').slice(0, 240) });
      setOpen(false); setDetails(''); setNotice('Denuncia recibida. Gracias por ayudar a cuidar la comunidad.');
      window.setTimeout(() => setNotice(''), 6000);
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo enviar la denuncia.'));
    } finally { setBusy(false); }
  }

  return <span className="tc-safety-report">
    <button type="button" className={compact ? 'tc-report-trigger tc-report-trigger--comment' : 'tc-report-trigger'} onClick={() => { setOpen(true); setError(''); }}><Flag size={14} /> {label}</button>
    {notice && <span className="tc-report-confirmation" role="status">{notice}</span>}
    {open && <div className="tc-report-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget && !busy) setOpen(false); }}>
      <section className="tc-report-dialog" role="dialog" aria-modal="true" aria-labelledby={dialogId}>
        <button type="button" className="tc-report-close" onClick={() => setOpen(false)} disabled={busy} aria-label="Cerrar denuncia"><X size={19} /></button>
        <span className="tc-eyebrow">CUIDAMOS EL ESPACIO</span>
        <h2 id={dialogId}>Denunciar {type === 'profile' ? 'perfil' : type === 'story' ? 'historia' : 'mensaje'}</h2>
        <p>La denuncia es privada y será revisada por el equipo.</p>
        <form onSubmit={submit}>
          <label>Motivo<select value={reason} onChange={event => setReason(event.target.value)}><option value="acoso">Acoso o intimidación</option><option value="contenido sexual no consentido">Contenido sexual no consentido</option><option value="amenazas">Amenazas</option><option value="suplantacion">Suplantación o engaño</option><option value="spam">Spam o publicidad</option><option value="otro">Otro incumplimiento</option></select></label>
          <label>Detalles (opcional)<textarea value={details} onChange={event => setDetails(event.target.value)} maxLength={150} rows={3} placeholder="Cuéntanos brevemente qué ocurrió." /></label>
          {error && <p className="tc-form-error" role="alert">{error}</p>}
          <button className="tc-primary-button" type="submit" disabled={busy}>{busy ? 'Enviando…' : 'Enviar denuncia'}</button>
        </form>
      </section>
    </div>}
  </span>;
}
