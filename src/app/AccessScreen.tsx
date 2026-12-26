import { useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { messageOf, request } from './api';
import type { Member } from './types';

type Props = { onAuthenticated: (member: Member) => void };

export function AccessScreen({ onAuthenticated }: Props) {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [alias, setAlias] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (mode === 'register' && !adultConfirmed) {
      setError('Confirma que tienes 18 años o más para crear tu cuenta.');
      return;
    }
    setBusy(true);
    try {
      const result = await request<{ member: Member }>(mode, 'POST', mode === 'register'
        ? { alias: alias.trim(), email: email.trim(), password, adultConfirmed: true }
        : { email: email.trim(), password });
      onAuthenticated(result.member);
    } catch (cause) {
      setError(messageOf(cause, 'No se pudo completar el acceso.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="tc-access">
      <div className="tc-access__visual" aria-hidden="true">
        <img src="/assets/editorial/hero-santiago.webp" alt="" />
        <div className="tc-access__visual-shade" />
        <div className="tc-access__visual-copy">
          <span>UN LUGAR PARA EXPLORAR SIN DISIMULAR</span>
          <p>La curiosidad abre la puerta.<br /><em>El deseo marca el pulso.</em></p>
          <ul className="tc-access__values">
            <li><strong>Deseo</strong><span>Dale espacio a lo que te despierta curiosidad.</span></li>
            <li><strong>Complicidad</strong><span>Encuentra conversaciones que no aparecen en cualquier parte.</span></li>
            <li><strong>Libertad</strong><span>Tú decides qué compartir, con quién y hasta dónde.</span></li>
          </ul>
        </div>
      </div>
      <section className="tc-access__panel">
        <a className="tc-brand" href="/" aria-label="THE CIRCLE, inicio">
          <img src="/assets/brand/lockup-principal.webp" alt="THE CIRCLE" />
        </a>
        <div className="tc-access__intro">
          <span className="tc-eyebrow">SANTIAGO · COMUNIDAD +18</span>
          <h1>{mode === 'register' ? 'Aquí puedes ser más tú.' : 'Qué bueno verte.'}</h1>
          <p>{mode === 'register'
            ? 'Un punto de encuentro para personas adultas con ganas de hablar de deseo, placer, fantasías, curiosidad y formas distintas de conectar. Sin tener que fingir ni encajar en moldes.'
            : 'Vuelve a las conversaciones, personas e ideas que te interesan.'}</p>
        </div>
        <div className="tc-auth-switch" role="tablist" aria-label="Acceso">
          <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'is-active' : ''} onClick={() => { setMode('register'); setError(''); }}>Crear cuenta</button>
          <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => { setMode('login'); setError(''); }}>Iniciar sesión</button>
        </div>
        <form className="tc-auth-form" onSubmit={submit}>
          {mode === 'register' && (
            <label className="tc-field">
              <span>¿Qué nombre quieres llevar aquí?</span>
              <span className="tc-field__control"><UserRound size={18} /><input value={alias} onChange={event => setAlias(event.target.value)} autoComplete="nickname" minLength={2} maxLength={40} placeholder="Tu nombre en el Círculo" required /></span>
            </label>
          )}
          <label className="tc-field">
            <span>Correo electrónico</span>
            <span className="tc-field__control"><Mail size={18} /><input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" placeholder="tu@correo.com" required /></span>
          </label>
          <label className="tc-field">
            <span>Contraseña</span>
            <span className="tc-field__control"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={event => setPassword(event.target.value)} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} minLength={mode === 'register' ? 10 : undefined} maxLength={128} placeholder={mode === 'register' ? 'Mínimo 10 caracteres' : 'Tu contraseña'} required /><button className="tc-password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span>
          </label>
          {mode === 'register' && (
            <label className="tc-age-check">
              <input type="checkbox" checked={adultConfirmed} onChange={event => setAdultConfirmed(event.target.checked)} />
              <span>Confirmo que tengo 18 años o más y acepto las normas de convivencia.</span>
            </label>
          )}
          {error && <p className="tc-form-error" role="alert">{error}</p>}
          <button className="tc-primary-button" type="submit" disabled={busy}>
            {busy ? 'Un momento…' : mode === 'register' ? 'Entrar al Círculo' : 'Entrar a THE CIRCLE'}
            {!busy && <ArrowRight size={18} />}
          </button>
        </form>
        <p className="tc-access__foot">Deseo sin presión. Curiosidad sin juicio. Libertad con acuerdos claros. +18.</p>
      </section>
    </main>
  );
}
