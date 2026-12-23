import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { BRAND_ASSETS } from '../data/circleData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img
                src={BRAND_ASSETS.markCoral}
                alt="Isotipo original THE CIRCLE"
              />
              <span className="serif-display" style={{ fontSize: '1.85rem', letterSpacing: '0.1em' }}>
                THE CIRCLE
              </span>
            </div>
            <p style={{ margin: 0, color: 'var(--ink-muted-on-dark)', fontSize: '0.93rem', lineHeight: 1.55 }}>
              Comunidad privada de adultos (+18) nacida en Santiago de Chile. Libertad, deseo, diversidad y cultura del consentimiento.
            </p>
            <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
              Santiago · Chile · +18
            </span>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Explorar</h3>
            <ul className="footer-list">
              <li><Link to="/#universo">El universo</Link></li>
              <li><Link to="/#intereses">Intereses y subgrupos</Link></li>
              <li><Link to="/#comunidad">Comunidad</Link></li>
              <li><Link to="/manifiesto">Manifiesto e identidad</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Estructura</h3>
            <ul className="footer-list">
              <li><Link to="/partners">Experiencias y partners</Link></li>
              <li><Link to="/cultura">Cultura y ensayos</Link></li>
              <li><Link to="/#incorporacion">Preparar solicitud</Link></li>
              <li><Link to="/miembros">Área privada (próximamente)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Transparencia</h3>
            <p style={{ margin: '0 0 1.2rem', fontSize: '0.88rem', color: 'var(--ink-muted-on-dark)', lineHeight: 1.55 }}>
              Etapa 01: organización de la comunidad. No somos propietarios de recintos ni atribuimos como propios eventos de terceros.
            </p>
            <button
              type="button"
              id="footer-back-to-top"
              className="ed-link"
              style={{ color: 'var(--ivory)' }}
              onClick={scrollToTop}
            >
              Volver arriba <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} THE CIRCLE · Santiago de Chile. Solo mayores de 18 años.</span>
          <span>Las experiencias de terceros pertenecen a sus respectivos partners.</span>
        </div>
      </div>
    </footer>
  );
}
