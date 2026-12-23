import { useState, type FormEvent } from 'react';
import { Check, LoaderCircle, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, SECTION_PHOTOS } from '../data/circleData';

type Application = {
  name: string;
  age: string;
  email: string;
  phone: string;
  city: string;
  work: string;
  motivation: string;
  contribution: string;
  expectation: string;
};

const INITIAL: Application = {
  name: '',
  age: '',
  email: '',
  phone: '',
  city: 'Santiago de Chile',
  work: '',
  motivation: '',
  contribution: '',
  expectation: '',
};

const QUESTIONS: { key: keyof Application; label: string; placeholder: string; wide?: boolean; type?: string }[] = [
  { key: 'name', label: '1. Nombre o alias', placeholder: 'Cómo prefieres presentarte' },
  { key: 'age', label: '2. Edad', placeholder: 'Debes ser mayor de 18 años', type: 'number' },
  { key: 'email', label: '3. Correo electrónico', placeholder: 'tu@correo.com', type: 'email' },
  { key: 'phone', label: '4. Teléfono / WhatsApp', placeholder: 'Código de país + número' },
  { key: 'city', label: '5. Ciudad o sector', placeholder: 'Santiago, Providencia, Ñuñoa…' },
  { key: 'work', label: '6. Ocupación o actividad', placeholder: 'A qué te dedicas actualmente' },
  { key: 'motivation', label: '7. ¿Qué te motiva a incorporarte?', placeholder: 'Cuéntanos qué te interesa de THE CIRCLE y qué afinidades te gustaría explorar.', wide: true },
  { key: 'contribution', label: '8. ¿Qué te gustaría aportar a la comunidad?', placeholder: 'Ideas, conocimientos, experiencias, participación o simplemente tu disposición a convivir.', wide: true },
  { key: 'expectation', label: '9. ¿Qué esperas encontrar en THE CIRCLE?', placeholder: 'Qué tipo de comunidad, conversaciones o experiencias esperas encontrar.', wide: true },
];

const CONSENTS = [
  { key: 'consent_data', label: 'Autorizo el tratamiento de mis datos exclusivamente para gestionar esta solicitud y la membresía.' },
  { key: 'consent_contact', label: 'Autorizo que THE CIRCLE me contacte respecto de mi solicitud y su resultado.' },
  { key: 'consent_truth', label: 'Declaro que la información entregada es verdadera y corresponde a una persona adulta.' },
  { key: 'consent_rules', label: 'He leído y acepto las normas de convivencia, consentimiento, privacidad y participación de THE CIRCLE.' },
] as const;

type ConsentKey = (typeof CONSENTS)[number]['key'];
type Consents = Record<ConsentKey, boolean>;
const EMPTY_CONSENTS: Consents = {
  consent_data: false,
  consent_contact: false,
  consent_truth: false,
  consent_rules: false,
};

export function JoinSection() {
  const [form, setForm] = useState<Application>(INITIAL);
  const [consents, setConsents] = useState<Consents>(EMPTY_CONSENTS);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const updateField = (key: keyof Application, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setError('');
    setSuccess(false);
  };

  const updateConsent = (key: ConsentKey, checked: boolean) => {
    setConsents((previous) => ({ ...previous, [key]: checked }));
    setError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess(false);

    if (Number(form.age) < 18 || Number(form.age) > 100) {
      setError('La incorporación está reservada exclusivamente a personas mayores de 18 años.');
      return;
    }
    if (Object.values(consents).some((accepted) => !accepted)) {
      setError('Para enviar la solicitud debes aceptar los cuatro consentimientos.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: Number(form.age), ...consents }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'No fue posible registrar tu solicitud. Inténtalo nuevamente.');
      }
      setReference(String(result.reference || ''));
      setSuccess(true);
      setForm(INITIAL);
      setConsents(EMPTY_CONSENTS);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Ocurrió un error de conexión. Inténtalo nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="incorporacion" className="join" aria-labelledby="join-heading">
      <div className="join-visual">
        <div className="join-bg-photo" aria-hidden="true">
          <img src={SECTION_PHOTOS.join} alt="" loading="lazy" decoding="async" />
          <div className="join-bg-scrim" />
        </div>
        <div className="join-visual-inner">
          <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
            Incorporación y admisión · Solo +18
          </span>
          <div className="join-lockup">
            <img src={BRAND_ASSETS.lockupPrincipal} alt="Logotipo principal THE CIRCLE" loading="lazy" />
          </div>
          <div>
            <h2 id="join-heading" className="join-heading">
              Un círculo de personas,
              <span className="serif-italic" style={{ display: 'block', color: 'var(--cream)' }}>
                no una lista de contactos.
              </span>
            </h2>
            <ul className="join-rules-list">
              <li>Ingreso inicial gratuito mediante solicitud y revisión.</li>
              <li>Solo personas mayores de 18 años.</li>
              <li>La admisión se basa en afinidad, respeto y compromiso con la convivencia.</li>
              <li>Ser miembro no implica disponibilidad afectiva o sexual ni garantiza encuentros.</li>
              <li>Tus datos no se venden ni se entregan a proveedores o terceros.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="join-panel">
        {success ? (
          <div className="join-form" role="status" aria-live="polite">
            <div className="form-feedback" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Check size={20} /> Solicitud recibida correctamente.
            </div>
            <h3>Tu solicitud ya está en revisión.</h3>
            <p>Guardamos tu información de forma privada. Conserva este código para cualquier consulta:</p>
            <p style={{ fontSize: '1.4rem', letterSpacing: '0.14em', fontWeight: 600 }}>{reference}</p>
            <p>La recepción no significa admisión automática. Revisaremos tu solicitud de acuerdo con los principios de THE CIRCLE.</p>
            <button type="button" className="btn-solid btn-dark" onClick={() => setSuccess(false)}>
              Volver al formulario
            </button>
          </div>
        ) : (
          <form className="join-form" onSubmit={handleSubmit} noValidate>
            <div className="form-honesty">
              <strong>Solicitud privada de incorporación.</strong> Responde las nueve preguntas. La información se envía al sistema de admisión y queda almacenada de forma privada para revisión administrativa.
            </div>

            <div className="form-row">
              {QUESTIONS.slice(0, 2).map((question) => (
                <div className="field" key={question.key}>
                  <label htmlFor={`join-${question.key}`}>{question.label}</label>
                  <input id={`join-${question.key}`} type={question.type || 'text'} min={question.type === 'number' ? 18 : undefined} max={question.type === 'number' ? 100 : undefined} required value={form[question.key]} onChange={(event) => updateField(question.key, event.target.value)} placeholder={question.placeholder} />
                </div>
              ))}
            </div>

            <div className="form-row">
              {QUESTIONS.slice(2, 4).map((question) => (
                <div className="field" key={question.key}>
                  <label htmlFor={`join-${question.key}`}>{question.label}</label>
                  <input id={`join-${question.key}`} type={question.type || 'text'} required value={form[question.key]} onChange={(event) => updateField(question.key, event.target.value)} placeholder={question.placeholder} />
                </div>
              ))}
            </div>

            {QUESTIONS.slice(4).map((question) => (
              <div className="field" key={question.key}>
                <label htmlFor={`join-${question.key}`}>{question.label}</label>
                {question.key === 'city' || question.key === 'work' ? (
                  <input id={`join-${question.key}`} type="text" required value={form[question.key]} onChange={(event) => updateField(question.key, event.target.value)} placeholder={question.placeholder} />
                ) : (
                  <textarea id={`join-${question.key}`} rows={3} required value={form[question.key]} onChange={(event) => updateField(question.key, event.target.value)} placeholder={question.placeholder} />
                )}
              </div>
            ))}

            <div className="field">
              <label>Consentimientos obligatorios</label>
              {CONSENTS.map((consent) => (
                <label className="age-check" htmlFor={consent.key} key={consent.key}>
                  <input id={consent.key} type="checkbox" checked={consents[consent.key]} onChange={(event) => updateConsent(consent.key, event.target.checked)} />
                  <span>{consent.label}</span>
                </label>
              ))}
            </div>

            {error && <p className="form-error" role="alert" style={{ margin: 0 }}>{error}</p>}

            <div className="form-actions">
              <button type="submit" id="join-submit-btn" className="btn-solid btn-dark" disabled={submitting}>
                {submitting ? <><LoaderCircle size={15} /> Enviando solicitud…</> : <>Enviar solicitud privada</>}
              </button>
            </div>
            <p className="label-micro" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
              <ShieldCheck size={15} /> Conexión segura · Acceso administrativo restringido
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
