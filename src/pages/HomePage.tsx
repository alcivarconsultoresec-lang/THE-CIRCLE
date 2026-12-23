import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { asset, BRAND_ASSETS } from '../data/circleData';
import { RevealImage } from '../components/RevealImage';
import { InterestShowcase } from '../components/InterestShowcase';
import { CommunityBand } from '../components/CommunityBand';
import { PartnersSection } from '../components/PartnersSection';
import { CultureSection } from '../components/CultureSection';
import { JoinSection } from '../components/JoinSection';

const RIBBON_WORDS = [
  'Libertad',
  'Placer',
  'Swinging',
  'Nudismo',
  'Fetichismos',
  'Diversidad',
  'Gastronomía',
  'Consentimiento',
  'Hedonismo',
  'Santiago +18',
];

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const scrollToUniverse = () => {
    document.getElementById('universo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* A. PORTADA / HERO */}
      <section ref={heroRef} className="hero" aria-label="Portada THE CIRCLE Santiago">
        <motion.div className="hero-media" style={{ y: heroY, scale: heroScale }}>
          <img
            src={asset('/assets/editorial/hero-santiago.webp')}
            alt="Terraza contemporánea en Santiago de Chile al atardecer con cordillera de los Andes, cortinas de lino y adultos compartiendo vino"
            className="hero-img"
            loading="eager"
            decoding="sync"
          />
        </motion.div>
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-content">
          <div>
            <motion.div
              className="hero-eyebrow label-micro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-eyebrow-rule" aria-hidden="true" />
              <span>Santiago de Chile · Comunidad privada +18</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              THE CIRCLE
              <span className="hero-title-italic">deseo, libertad y pertenencia</span>
            </motion.h1>
          </div>

          <motion.div
            className="hero-side"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-sub">
              Un punto de encuentro adulto para conectar afinidades, explorar el placer y descubrir experiencias compatibles.
            </p>
            <div className="hero-cta-row">
              <a href="#incorporacion" className="btn-solid" id="hero-join-btn">
                Entrar al círculo
              </a>
              <a href="#intereses" className="btn-outline" id="hero-explore-btn">
                Explorar
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hero-scroll label-micro">
          <span>01 — Sexualidad · Diversidad · Hedonismo</span>
          <button
            type="button"
            id="hero-scroll-cue"
            className="hero-scroll-btn label-micro"
            onClick={scrollToUniverse}
            aria-label="Desplazarse hacia El Universo"
          >
            Deslizar <ArrowDown size={14} />
          </button>
        </div>
      </section>

      {/* B. EL UNIVERSO THE CIRCLE */}
      <section id="universo" className="universe" aria-labelledby="universe-heading">
        <div className="container">
          <div className="universe-grid">
            <div className="universe-visual">
              <RevealImage
                src={asset('/assets/editorial/universe-ivory.webp')}
                alt="Manos y hombros diversos descansando sobre sábanas de lino marfil iluminadas por sol de tarde"
                className="universe-main-photo"
                parallaxOffset={28}
                priority
              />
              <motion.div
                className="universe-stamp"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={BRAND_ASSETS.lockupSantiago}
                  alt="Sello oficial THE CIRCLE Santiago sobre carbón texturado"
                  loading="lazy"
                />
              </motion.div>
            </div>

            <motion.div
              className="universe-copy"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="label-micro section-kicker">El universo THE CIRCLE</span>
              <h2 id="universe-heading" className="universe-heading">
                El deseo no es
                <span className="serif-italic" style={{ display: 'block', color: 'var(--burnt)' }}>
                  un tema secundario.
                </span>
              </h2>
              <p className="universe-lead">
                No somos una revista de lujo, ni una discoteca, ni una vitrina pornográfica. Somos una comunidad adulta que reúne intereses compartidos alrededor de la sexualidad, el cuerpo, la mesa y el encuentro.
              </p>
              <p className="universe-note">
                Aquí el respeto y el consentimiento no enfrían la energía: hacen posible que la libertad sea real.
              </p>

              <div className="universe-pillars" aria-label="Dimensiones del universo">
                <span className="universe-pillar">Libertad</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Complicidad</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Diversidad</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Consentimiento</span>
              </div>

              <div style={{ paddingTop: '0.4rem' }}>
                <Link to="/manifiesto" className="ed-link" id="universe-manifesto-link">
                  Leer manifiesto e identidad <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kinetic editorial ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...RIBBON_WORDS, ...RIBBON_WORDS].map((word, idx) => (
            <span key={`${word}-${idx}`} className="ribbon-item">
              <span>{word}</span>
              <span className="ribbon-dot" />
            </span>
          ))}
        </div>
      </div>

      {/* C. INTERESES Y EXPLORACIÓN (5 Subgrupos con paletas originales) */}
      <InterestShowcase />

      {/* D. COMUNIDAD */}
      <CommunityBand />

      {/* E. EXPERIENCIAS Y PARTNERS (Modelo honesto en dos etapas) */}
      <PartnersSection compact />

      {/* F. CULTURA Y CONTENIDO */}
      <CultureSection />

      {/* G. INCORPORACIÓN (+18, ficha local honesta) */}
      <JoinSection />
    </main>
  );
}
