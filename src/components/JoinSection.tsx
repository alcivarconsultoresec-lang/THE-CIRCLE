import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_EMAIL_DRAFT, INTEREST_OPTIONS, SECTION_PHOTOS } from '../data/circleData';

export function JoinSection() {
  const [alias, setAlias] = useState('');
  const [city, setCity] = useState('Santiago de Chile');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [selected, setSelected] = useState<string[]>(['sensoriales']);
  const [isAdult, setIsAdult] = useState(false);
  const [acceptsNorms, setAcceptsNorms] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const toggleInterest = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildSummary = () => {
    const labels = selected
      .map((id) => INTEREST_OPTIONS.find((opt) => opt.id === id)?.label ?? id)
      .join(', ');
    return [
      'THE CIRCLE — Borrador de ficha de interés (+18)',
      '-----------------------------------------------',
      `Nombre o alias: ${alias.trim() || '(sin indicar)'}`,
      `Ciudad / sector: ${city.trim() || 'Santiago de Chile'}`,
      `Correo de contacto: ${email.trim() || '(sin indicar)'}`,
      `Intereses: ${labels || '(ninguno seleccionado)'}`,
      `Confirmación +18: Sí`,
      `Acepta normas de convivencia y privacidad: Sí`,
      note.trim() ? `Comentario:\n${note.trim()}` : '',
      '',
      'Generado localmente en el navegador. No enviado automáticamente a ningún servidor.',
    ]
      .filter((line) => line !== undefined)
      .join('\n');
  };

  const validate = () => {
    if (!isAdult) {
      setError('Debes confirmar que eres mayor de 18 años.');
      setFeedback('');
      return false;
    }
    if (!acceptsNorms) {
      setError('Debes aceptar las normas de convivencia, consentimiento y privacidad.');
      setFeedback('');
      return false;
    }
    if (selected.length === 0) {
      setError('Selecciona al menos un interés o afinidad.');
      setFeedback('');
      return false;
    }
    setError('');
    return true;
  };

  const handleCopy = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = buildSummary();
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('Borrador copiado al portapapeles. No se envió ni guardó en ningún servidor.');
    } catch {
      setFeedback('No se pudo acceder al portapapeles. Usa la descarga en archivo .txt.');
    }
  };

  const handleDownload = () => {
    if (!validate()) return;
    const blob = new Blob([buildSummary()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-circle-borrador-solicitud.txt';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Borrador descargado en tu equipo (the-circle-borrador-solicitud.txt).');
  };

  const handleMailDraft = () => {
    if (!validate()) return;
    const subject = encodeURIComponent('Solicitud de ingreso — THE CIRCLE (+18)');
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${CONTACT_EMAIL_DRAFT}?subject=${subject}&body=${body}`;
    setFeedback('Borrador abierto en tu aplicación de correo local. El envío depende de tu propio cliente de correo.');
  };

  return (
    <section id="incorporacion" className="join" aria-labelledby="join-heading">
      <div className="join-visual">
        <div className="join-bg-photo" aria-hidden="true">
          <img
            src={SECTION_PHOTOS.join}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div className="join-bg-scrim" />
        </div>

        <div className="join-visual-inner">
          <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
            Incorporación y admisión · Solo +18
          </span>

          <div className="join-lockup">
            <img
              src={BRAND_ASSETS.lockupPrincipal}
              alt="Logotipo principal THE CIRCLE sobre carbón texturado"
              loading="lazy"
            />
          </div>

          <div>
            <h2 id="join-heading" className="join-heading">
              Ingreso gratuito,
              <span className="serif-italic" style={{ display: 'block', color: 'var(--cream)' }}>
                mediante solicitud.
              </span>
            </h2>
            <ul className="join-rules-list">
              <li>Exclusivo para personas mayores de 18 años.</li>
              <li>Membresía inicial gratuita sujeta a revisión y aprobación.</li>
              <li>Requiere aceptar las normas de convivencia y privacidad.</li>
              <li>La admisión no implica consentimiento a mensajes privados, invitaciones ni propuestas sexuales.</li>
              <li>La privacidad es fundamental: no vendemos ni cedemos datos.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="join-panel">
        <form className="join-form" onSubmit={handleCopy} noValidate>
          <div className="form-honesty">
            <strong>Estado técnico de este formulario:</strong> esta web estática todavía <strong>no cuenta con backend ni base de datos conectados</strong>. Esta herramienta no envía ni registra solicitudes automáticamente; únicamente prepara un borrador local para copiar, descargar o abrir en tu correo. La recepción automatizada requiere integración posterior.
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="join-alias">Nombre o alias</label>
              <input
                id="join-alias"
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                placeholder="Cómo prefieres presentarte"
                autoComplete="name"
              />
            </div>

            <div className="field">
              <label htmlFor="join-city">Ciudad o sector</label>
              <input
                id="join-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Santiago, Providencia, Ñuñoa…"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="join-email">Correo de contacto</label>
            <input
              id="join-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label>Intereses y afinidades</label>
            <div className="chip-grid" role="group" aria-label="Selecciona tus intereses">
              {INTEREST_OPTIONS.map((opt) => {
                const active = selected.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    id={`chip-interest-${opt.id}`}
                    type="button"
                    aria-pressed={active}
                    className={`chip-toggle ${active ? 'is-selected' : ''}`}
                    onClick={() => toggleInterest(opt.id)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <label htmlFor="join-note">Presentación breve (opcional)</label>
            <textarea
              id="join-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Qué te interesa explorar, qué esperas de la comunidad…"
            />
          </div>

          <label className="age-check" htmlFor="join-adult-confirm">
            <input
              id="join-adult-confirm"
              type="checkbox"
              checked={isAdult}
              onChange={(e) => setIsAdult(e.target.checked)}
            />
            <span>
              Confirmo que soy <strong>mayor de 18 años</strong>.
            </span>
          </label>

          <label className="age-check" htmlFor="join-norms-confirm">
            <input
              id="join-norms-confirm"
              type="checkbox"
              checked={acceptsNorms}
              onChange={(e) => setAcceptsNorms(e.target.checked)}
            />
            <span>
              Acepto las <strong>normas de convivencia y privacidad</strong> y comprendo que este formulario solo genera un borrador local en mi navegador.
            </span>
          </label>

          {error && (
            <p className="form-error" role="alert" style={{ margin: 0 }}>
              {error}
            </p>
          )}

          {feedback && (
            <p className="form-feedback" role="status" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Check size={16} /> {feedback}
            </p>
          )}

          <div className="form-actions">
            <button type="submit" id="join-copy-btn" className="btn-solid btn-dark">
              <Copy size={14} /> Copiar borrador
            </button>
            <button
              type="button"
              id="join-download-btn"
              className="btn-outline"
              onClick={handleDownload}
            >
              <Download size={14} /> Descargar .txt
            </button>
            <button
              type="button"
              id="join-mail-btn"
              className="btn-outline"
              onClick={handleMailDraft}
            >
              <Mail size={14} /> Abrir borrador mail
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
