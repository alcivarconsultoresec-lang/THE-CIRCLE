import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { BRAND_ASSETS } from '../data/circleData';

export function MembersPage() {
  return (
    <main>
      <section className="members-shell">
        <div className="container">
          <div className="members-grid">
            <div>
              <span className="label-micro section-kicker">Arquitectura pública / privada</span>
              <h1 className="page-hero-title" style={{ marginTop: '0.8rem' }}>
                Área privada
                <span className="serif-italic" style={{ display: 'block', color: 'var(--cobalt)' }}>
                  en preparación.
                </span>
              </h1>
              <p className="page-hero-lead">
                La estructura de rutas ya separa el universo público del futuro espacio reservado a miembros verificados mayores de 18 años.
              </p>
              <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
                <Link to="/#incorporacion" className="btn-solid btn-dark">
                  Armar ficha local <ArrowRight size={14} />
                </Link>
                <Link to="/" className="btn-outline">
                  Volver al inicio
                </Link>
              </div>
            </div>

            <div className="members-status-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: 'var(--cobalt)' }}>
                <Lock size={18} strokeWidth={1.6} />
                <span className="label-micro">Estado actual · Sin autenticación conectada</span>
              </div>
              <img
                src={BRAND_ASSETS.isotipoCobalto}
                alt="Isotipo cobalto THE CIRCLE sobre marfil"
                style={{ width: 120, height: 120, objectFit: 'cover', mixBlendMode: 'multiply' }}
              />
              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.6, color: 'var(--charcoal-ink)' }}>
                Para no simular una funcionalidad inexistente, no se incluye un formulario falso de inicio de sesión ni cuentas activas. Cuando se conecte la capa de autenticación y base de datos, esta ruta alojará el acceso privado para miembros.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
