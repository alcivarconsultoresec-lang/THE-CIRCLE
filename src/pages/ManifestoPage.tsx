import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, SECTION_PHOTOS, SUBGROUP_DIMENSIONS } from '../data/circleData';
import { RevealImage } from '../components/RevealImage';

export function ManifestoPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label-micro section-kicker">Manifiesto & identidad visual</span>
          <h1 className="page-hero-title">
            Un círculo abierto
            <span className="serif-italic" style={{ display: 'block', color: 'var(--burnt)' }}>
              a adultos reales.
            </span>
          </h1>
          <p className="page-hero-lead">
            Nacida en Santiago de Chile, THE CIRCLE organiza una comunidad privada donde la sexualidad adulta, el placer, el naturalismo, la gastronomía y la cultura conversan sin doble discurso.
          </p>
        </div>
      </section>

      <section className="universe" style={{ paddingTop: 'clamp(3.5rem, 6vw, 6rem)' }}>
        <div className="container">
          <div className="universe-grid">
            <RevealImage
              src={SECTION_PHOTOS.manifesto}
              alt="Sala contemporánea en Santiago al atardecer con lámpara cálida, libros y copas de vino"
              className="exp-media"
              parallaxOffset={22}
              priority
            />
            <div className="universe-copy">
              <h2 className="serif-display" style={{ fontSize: 'var(--t-h2)', margin: 0 }}>
                Lo que somos — y lo que no.
              </h2>
              <p className="universe-note">
                <strong>Somos</strong> una comunidad que conecta personas mayores de 18 años con afinidades explícitas, promueve el consentimiento como lenguaje cotidiano y prepara el terreno para experiencias compatibles con partners verificados.
              </p>
              <p className="universe-note">
                <strong>No somos</strong> una discoteca, una productora de fiestas, una revista de lujo inaccesible ni una plataforma pornográfica.
              </p>
              <div>
                <Link to="/#incorporacion" className="btn-solid btn-dark">
                  Preparar mi ficha <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Original Identity Archive */}
      <section className="identity-gallery" aria-labelledby="identity-archive-heading">
        <div className="container">
          <div style={{ marginBottom: '2.8rem' }}>
            <span className="label-micro section-kicker">Archivo original de marca</span>
            <h2 id="identity-archive-heading" className="serif-display" style={{ fontSize: 'var(--t-h2)', margin: '0.6rem 0 0' }}>
              Sistema de emblemas preservado
            </h2>
          </div>

          <div className="identity-grid">
            <figure className="identity-tile" style={{ margin: 0 }}>
              <img src={BRAND_ASSETS.isotipoAprobado} alt="Isotipo principal aprobado coral sobre carbón" />
              <figcaption className="label-micro" style={{ color: 'var(--ash)' }}>Isotipo aprobado</figcaption>
            </figure>
            <figure className="identity-tile" style={{ margin: 0 }}>
              <img src={BRAND_ASSETS.lockupSantiago} alt="Lockup THE CIRCLE Santiago" />
              <figcaption className="label-micro" style={{ color: 'var(--ash)' }}>Edición Santiago</figcaption>
            </figure>
            <figure className="identity-tile" style={{ margin: 0 }}>
              <img src={BRAND_ASSETS.isotipoCobalto} alt="Variante isotipo cobalto sobre marfil" />
              <figcaption className="label-micro" style={{ color: 'var(--ash)' }}>Variante cobalto</figcaption>
            </figure>
            {SUBGROUP_DIMENSIONS.map((sub) => (
              <figure key={sub.id} className="identity-tile" style={{ margin: 0 }}>
                <img src={sub.logoSrc} alt={`Subgrupo ${sub.title}`} />
                <figcaption className="label-micro" style={{ color: 'var(--ash)' }}>
                  {sub.index} · {sub.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
