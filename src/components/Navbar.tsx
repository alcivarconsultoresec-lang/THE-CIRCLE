import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/circleData';

const NAV_ITEMS = [
  { label: 'Universo', to: '/inicio#universo', idx: '01' },
  { label: 'Comunidad', to: '/miembros/descubrir', idx: '02' },
  { label: 'Convivencia', to: '/inicio#convivencia', idx: '03' },
  { label: 'Experiencias', to: '/partners', idx: '04' },
  { label: 'Blog', to: '/blog', idx: '05' },
  { label: 'Área privada', to: '/miembros', idx: '06' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isLightPage = pathname === '/manifiesto' || pathname === '/partners' || pathname === '/miembros';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${isLightPage ? 'is-light-page' : ''}`}
      >
        <div className="nav-inner">
          <Link to="/inicio" className="nav-brand" id="nav-logo-link" aria-label="THE CIRCLE inicio">
            <img
              src={BRAND_ASSETS.markCoral}
              alt="Isotipo original THE CIRCLE"
              className="nav-mark"
            />
            <span className="nav-wordmark">THE CIRCLE</span>
          </Link>

          <nav aria-label="Navegación principal">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.to === pathname ||
                  (item.to === '/blog' && (pathname.startsWith('/blog') || pathname === '/cultura'));
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <Link to="/inicio#incorporacion" className="nav-cta" id="nav-join-cta">
              Ingreso +18
            </Link>
            <button
              type="button"
              id="nav-menu-toggle"
              className="nav-burger"
              aria-label="Abrir menú de navegación"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú principal"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-top">
              <Link
                to="/inicio"
                className="nav-brand"
                onClick={() => setMenuOpen(false)}
              >
                <img
                  src={BRAND_ASSETS.markCoral}
                  alt="Isotipo THE CIRCLE"
                  className="nav-mark"
                />
                <span className="nav-wordmark">THE CIRCLE</span>
              </Link>
              <button
                type="button"
                id="nav-menu-close"
                className="nav-burger"
                aria-label="Cerrar menú"
                onClick={() => setMenuOpen(false)}
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <ul className="mobile-menu-list">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.045, duration: 0.4 }}
                >
                  <Link
                    to={item.to}
                    className="mobile-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className="idx">{item.idx}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mobile-menu-foot">
              <Link
                to="/inicio#incorporacion"
                className="btn-solid"
                onClick={() => setMenuOpen(false)}
              >
                Solicitar ingreso +18
              </Link>
              <p className="label-micro" style={{ margin: 0 }}>
                Santiago de Chile · Comunidad privada de adultos (+18)
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
