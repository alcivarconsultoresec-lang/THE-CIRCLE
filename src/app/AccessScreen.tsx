import { useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { messageOf, request } from './api';
import type { Member } from './types';
import { BrandLogo } from './BrandLogo';

type Mode = 'register' | 'login' | 'forgot' | 'reset';
type Props = { onAuthenticated: (member: Member) => void };

export function AccessScreen({ onAuthenticated }: Props) {
  const initialToken = new URLSearchParams(window.location.search).get('reset') || '';
  const [mode, setMode] = useState<Mode>(initialToken ? 'reset' : 'register');
  const [resetToken] = useState(initialToken);
  const [alias, setAlias] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setBusy(true);
    try {
      if (mode === 'forgot') {
        const result = await request<{ message: string }>('request-password-reset', 'POST', { email: email.trim() });
        setSuccess(result.message);
      } else if (mode === 'reset') {
        await request('reset-password', 'POST', { token: resetToken, password });
        setSuccess('Tu contraseña se actualizó. Ya puedes iniciar sesión.');
        setMode('login');
        setPassword('');
        window.history.replaceState({}, '', window.location.pathname);
      } else {
        if (mode === 'register' && !adultConfirmed) {
          setError('Confirma que tienes 18 años o más para crear tu cuenta.');
          return;
        }
        const result = await request<{ member: Member }>(mode, 'POST', mode === 'register'
          ? { alias: alias.trim(), email: email.trim(), password, adultConfirmed: true }
          : { email: email.trim(), password });
        onAuthenticated(result.member);
      }
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo completar la operación.'));
    } finally {
      setBusy(false);
    }
  }

  const heading = mode === 'register' ? 'El Círculo que estabas buscando.'
    : mode === 'forgot' ? 'Recupera tu acceso.'
    : mode === 'reset' ? 'Una nueva contraseña.' : 'Qué bueno verte.';

  return (
    <main className="tc-access">
      <div className="tc-access__visual" aria-hidden="true">
        <img src="/assets/editorial/hero-santiago.webp" alt="" />
        <div className="tc-access__visual-shade" />
        <div className="tc-access__visual-copy">
          <span>NUDISMO · SWINGING · ENCUENTROS · +18</span>
          <p>Una comunidad para explorar.<br /><em>Conocer, compartir, conectar.</em></p>
          <ul className="tc-access__values">
            <li><strong>Descubre</strong><span>Conoce personas, perfiles e intereses del ambiente liberal.</span></li>
            <li><strong>Participa</strong><span>Comparte fotos, experiencias, preguntas y fantasías.</span></li>
            <li><strong>Conecta</strong><span>Explora afinidades y conversa directamente con otros miembros.</span></li>
          </ul>
        </div>
      </div>
      <section className="tc-access__panel">
        <a className="tc-brand" href="/" aria-label="THE CIRCLE, inicio">
          <BrandLogo />
        </a>
        <div className="tc-access__intro">
          <span className="tc-eyebrow">SANTIAGO · COMUNIDAD +18</span>
          <h1>{heading}</h1>
          <p>{mode === 'register'
            ? 'Una comunidad +18 para personas interesadas en nudismo, swinging, fiestas liberales, fantasías y nuevas conexiones. Crea tu perfil, descubre a otros miembros, participa en conversaciones y comparte lo que te interesa.'
            : mode === 'forgot' ? 'Te enviaremos un enlace seguro al correo asociado a tu cuenta.'
            : mode === 'reset' ? 'Elige una contraseña nueva para volver a entrar al Círculo.'
            : 'Vuelve a las conversaciones, personas e ideas que te interesan.'}</p>
        </div>
        {mode !== 'forgot' && mode !== 'reset' && <div className="tc-auth-switch" role="tablist" aria-label="Acceso">
          <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'is-active' : ''} onClick={() => { setMode('register'); setError(''); setSuccess(''); }}>Crear cuenta</button>
          <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => { setMode('login'); setError(''); setSuccess(''); }}>Iniciar sesión</button>
        </div>}
        <form className="tc-auth-form" onSubmit={submit}>
          {mode === 'register' && <label className="tc-field">
            <span>¿Qué nombre quieres llevar aquí?</span>
            <span className="tc-field__control"><UserRound size={18} /><input value={alias} onChange={event => setAlias(event.target.value)} autoComplete="nickname" minLength={2} maxLength={40} placeholder="Tu nombre en el Círculo" required /></span>
          </label>}
          {mode !== 'reset' && <label className="tc-field">
            <span>Correo electrónico</span>
            <span className="tc-field__control"><Mail size={18} /><input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" placeholder="tu@correo.com" required /></span>
          </label>}
          {mode !== 'forgot' && <label className="tc-field">
            <span>{mode === 'reset' ? 'Nueva contraseña' : 'Contraseña'}</span>
            <span className="tc-field__control"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={event => setPassword(event.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={mode === 'login' ? undefined : 10} maxLength={128} placeholder={mode === 'login' ? 'Tu contraseña' : 'Mínimo 10 caracteres'} required /><button className="tc-password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span>
          </label>}
          {mode === 'register' && <label className="tc-age-check">
            <input type="checkbox" checked={adultConfirmed} onChange={event => setAdultConfirmed(event.target.checked)} />
            <span>Confirmo que tengo 18 años o más y acepto las normas de convivencia.</span>
          </label>}
          {mode === 'login' && <button className="tc-auth-recovery" type="button" onClick={() => { setMode('forgot'); setError(''); setSuccess(''); setPassword(''); }}>¿Olvidaste tu contraseña?</button>}
          {(mode === 'forgot' || mode === 'reset') && <button className="tc-auth-recovery" type="button" onClick={() => { setMode('login'); setError(''); setSuccess(''); }}>Volver a iniciar sesión</button>}
          {error && <p className="tc-form-error" role="alert">{error}</p>}
          {success && <p className="tc-success-message" role="status">{success}</p>}
          <button className="tc-primary-button" type="submit" disabled={busy}>
            {busy ? 'Un momento…' : mode === 'register' ? 'Entrar al Círculo' : mode === 'login' ? 'Entrar a THE CIRCLE' : mode === 'forgot' ? 'Enviar enlace de recuperación' : 'Guardar nueva contraseña'}
            {!busy && <ArrowRight size={18} />}
          </button>
        </form>
        <p className="tc-access__foot">Nudismo, swinging y deseo compartido. Tú decides cómo participar. +18.</p>
      </section>
    </main>
  );
}
