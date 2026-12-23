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
              Comunidad adulta (+18), curada y participativa nacida en Santiago de Chile. Sexualidad, placer, consentimiento, privacidad y conexiones humanas.
            </p>
            <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
              Membresía inicial gratuita · Solo +18
            </span>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Comunidad</h3>
            <ul className="footer-list">
              <li><Link to="/inicio#universo">El universo</Link></li>
              <li><Link to="/miembros">Entrar a la comunidad</Link></li>
              <li><Link to="/inicio#convivencia">Convivencia y privacidad</Link></li>
              <li><Link to="/inicio#whatsapp">Espacios WhatsApp</Link></li>
              <li><Link to="/manifiesto">Manifiesto e identidad</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Contenido y acceso</h3>
            <ul className="footer-list">
              <li><Link to="/blog">Blog editorial (6 artículos)</Link></li>
              <li><Link to="/partners">Experiencias y proveedores</Link></li>
              <li><Link to="/inicio#incorporacion">Incorporación y admisión</Link></li>
              <li><Link to="/miembros">Muro y directorio de miembros</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="label-micro footer-col-title">Principios</h3>
            <p style={{ margin: '0 0 1.2rem', fontSize: '0.88rem', color: 'var(--ink-muted-on-dark)', lineHeight: 1.55 }}>
              No vendemos ni entregamos bases de datos. Las actividades de terceros pertenecen a sus respectivos proveedores externos y la admisión no garantiza contacto ni acceso particular.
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
          <span>© {new Date().getFullYear()} THE CIRCLE · Santiago de Chile. Exclusivo mayores de 18 años.</span>
          <span>Privacidad, consentimiento y autonomía en cada espacio.</span>
        </div>
      </div>
    </footer>
  );
}
