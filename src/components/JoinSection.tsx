import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_EMAIL_DRAFT, INTEREST_OPTIONS } from '../data/circleData';

export function JoinSection() {
  const [alias, setAlias] = useState('');
  const [city, setCity] = useState('Santiago de Chile');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [selected, setSelected] = useState<string[]>(['exploracion']);
  const [isAdult, setIsAdult] = useState(false);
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
      'THE CIRCLE — Ficha de interés (+18)',
      '------------------------------------',
      `Nombre o alias: ${alias.trim() || '(sin indicar)'}`,
      `Ciudad / sector: ${city.trim() || 'Santiago de Chile'}`,
      `Correo de contacto: ${email.trim() || '(sin indicar)'}`,
      `Intereses: ${labels || '(ninguno seleccionado)'}`,
      `Confirmación +18: Sí`,
      note.trim() ? `Comentario:\n${note.trim()}` : '',
      '',
      'Generado localmente desde la web de THE CIRCLE (sin envío automático a servidor).',
    ]
      .filter((line) => line !== undefined)
      .join('\n');
  };

  const validate = () => {
    if (!isAdult) {
      setError('Confirma que eres mayor de 18 años para preparar tu ficha.');
      setFeedback('');
      return false;
    }
    if (selected.length === 0) {
      setError('Selecciona al menos un interés o subgrupo.');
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
      setFeedback('Ficha copiada al portapapeles. No se envió ningún dato a un servidor.');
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
    a.download = 'the-circle-ficha-interes.txt';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Archivo descargado en tu equipo (the-circle-ficha-interes.txt).');
  };

  const handleMailDraft = () => {
    if (!validate()) return;
    const subject = encodeURIComponent('Interés en THE CIRCLE Santiago (+18)');
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${CONTACT_EMAIL_DRAFT}?subject=${subject}&body=${body}`;
    setFeedback('Borrador abierto en tu aplicación de correo. Tú decides a quién enviarlo.');
  };

  return (
    <section id="incorporacion" className="join" aria-labelledby="join-heading">
      <div className="join-visual">
        <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
          Incorporación · Solo adultos (+18)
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
            Entra al círculo
            <span className="serif-italic" style={{ display: 'block', color: 'var(--cream)' }}>
              a tu propio ritmo.
            </span>
          </h2>
          <p style={{ margin: '1rem 0 0', color: 'var(--ink-muted-on-dark)', maxWidth: '34ch', fontSize: '0.95rem' }}>
            Prepara tu perfil de intereses según tus afinidades. Sin algoritmos intrusivos ni promesas vacías.
          </p>
        </div>
      </div>

      <div className="join-panel">
        <form className="join-form" onSubmit={handleCopy} noValidate>
          <div className="form-honesty">
            <strong>Transparencia técnica:</strong> esta versión todavía no tiene base de datos ni backend conectado. Tus datos <strong>no se transmiten ni se guardan</strong> en ningún servidor: aquí puedes armar tu ficha local para copiarla, descargarla o abrir un borrador de correo.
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
            <label htmlFor="join-email">Correo (opcional para tu ficha)</label>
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
            <label>Intereses y subgrupos</label>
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
            <label htmlFor="join-note">Qué te despierta curiosidad (opcional)</label>
            <textarea
              id="join-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Solo, pareja, interés en gastronomía, propuesta de partner…"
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
              Confirmo que soy <strong>mayor de 18 años</strong> y que comprendo que esta ficha se genera únicamente en mi navegador.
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
              <Copy size={14} /> Copiar ficha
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
              <Mail size={14} /> Borrador mail
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
