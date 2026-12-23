import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PartnersSection } from '../components/PartnersSection';

export function PartnersPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label-micro section-kicker">Modelo operativo & alianzas</span>
          <h1 className="page-hero-title">
            Experiencias
            <span className="serif-italic" style={{ display: 'block', color: 'var(--cobalt)' }}>
              sin ficción.
            </span>
          </h1>
          <p className="page-hero-lead">
            En esta primera fase no existen locales propios ni eventos confirmados publicados. Esta página establece la estructura para diferenciar con claridad las experiencias de partners externos de las futuras iniciativas de THE CIRCLE.
          </p>
        </div>
      </section>

      <PartnersSection />

      <section style={{ padding: '4rem 0 6rem', background: 'var(--charcoal)', color: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
          <div>
            <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>Convocatoria abierta</span>
            <h2 className="serif-display" style={{ fontSize: 'var(--t-h2)', margin: '0.5rem 0 0' }}>
              ¿Ofreces una experiencia afín?
            </h2>
          </div>
          <Link to="/#incorporacion" className="btn-solid">
            Preparar ficha de partner <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
