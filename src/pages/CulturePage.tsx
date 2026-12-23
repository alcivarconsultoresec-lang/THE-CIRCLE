import { CultureSection } from '../components/CultureSection';

export function CulturePage() {
  return (
    <main>
      <section className="page-hero is-dark">
        <div className="container">
          <span className="label-micro section-kicker on-dark">Archivo editorial</span>
          <h1 className="page-hero-title">
            Cultura, deseo
            <span className="serif-italic" style={{ display: 'block', color: 'var(--coral-soft)' }}>
              y educación sexual.
            </span>
          </h1>
          <p className="page-hero-lead">
            Textos breves para abrir conversación sobre consentimiento, naturalismo, diversidad corporal y placer cotidiano. Haz clic en cualquier portada para abrir la lectura.
          </p>
        </div>
      </section>

      <CultureSection showAllLink={false} />
    </main>
  );
}
