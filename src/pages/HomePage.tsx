import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS, SECTION_PHOTOS } from '../data/circleData';
import { RevealImage } from '../components/RevealImage';
import { InterestShowcase } from '../components/InterestShowcase';
import { CommunityBand } from '../components/CommunityBand';
import { CoexistenceSection } from '../components/CoexistenceSection';
import { WhatsAppSection } from '../components/WhatsAppSection';
import { PartnersSection } from '../components/PartnersSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { JoinSection } from '../components/JoinSection';

const RIBBON_WORDS = [
  'Sexualidad adulta',
  'Consentimiento',
  'BDSM & Shibari',
  'Nudismo',
  'Fetichismos',
  'Swinging',
  'Hedonismo',
  'Privacidad',
  'Educación sexual',
  'Comunidad +18',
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
      {/* A. INICIO / HERO */}
      <section ref={heroRef} className="hero" aria-label="Inicio THE CIRCLE">
        <motion.div className="hero-media" style={{ y: heroY, scale: heroScale }}>
          <img
            src={SECTION_PHOTOS.hero}
            alt="Terraza contemporánea en Santiago de Chile al atardecer con adultos compartiendo vino y conversación"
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
              <span>Comunidad adulta curada · +18 · Santiago de Chile</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              THE CIRCLE
              <span className="hero-title-italic">sexualidad, placer y comunidad</span>
            </motion.h1>
          </div>

          <motion.div
            className="hero-side"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-sub">
              Comunidad participativa para adultos (+18) donde el deseo, el hedonismo, la exploración y los vínculos honestos se viven con consentimiento y privacidad. Membresía inicial gratuita mediante solicitud y aprobación.
            </p>
            <div className="hero-cta-row">
              <a href="#incorporacion" className="btn-solid" id="hero-join-btn">
                Solicitar ingreso +18
              </a>
              <a href="#universo" className="btn-outline" id="hero-explore-btn">
                Cómo funciona
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hero-scroll label-micro">
          <span>01 — Comunidad curada · Consentimiento · Autonomía</span>
          <button
            type="button"
            id="hero-scroll-cue"
            className="hero-scroll-btn label-micro"
            onClick={scrollToUniverse}
            aria-label="Desplazarse hacia El Universo"
          >
            Explorar <ArrowDown size={14} />
          </button>
        </div>
      </section>

      {/* B. EL UNIVERSO THE CIRCLE */}
      <section id="universo" className="universe" aria-labelledby="universe-heading">
        <div className="container">
          <div className="universe-grid">
            <div className="universe-visual">
              <RevealImage
                src={SECTION_PHOTOS.universe}
                alt="Manos y hombros diversos descansando sobre lino marfil iluminado por sol cálido"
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
                Por qué existe
                <span className="serif-italic" style={{ display: 'block', color: 'var(--burnt)' }}>
                  y qué tiene cabida aquí.
                </span>
              </h2>
              <p className="universe-lead">
                No somos una revista de lujo, ni una app de citas rápidas, ni una productora de fiestas. Existimos para ofrecer a personas adultas un entorno confiable donde hablar de sexualidad, explorar afinidades y construir conexiones reales sin prejuicios.
              </p>
              <p className="universe-note">
                Aquí conviven intereses como BDSM, shibari, fetichismos, nudismo y naturismo, swinging, experiencias sensoriales, educación sexual y encuentros sociales —siempre bajo consentimiento, respeto y autonomía personal.
              </p>

              <div className="universe-pillars" aria-label="Ejes de THE CIRCLE">
                <span className="universe-pillar">BDSM & Shibari</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Nudismo & Naturismo</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Fetichismos</span>
                <span className="universe-pillar">·</span>
                <span className="universe-pillar">Educación sexual</span>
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

      {/* B2. INTERESES Y EXPLORACIÓN */}
      <InterestShowcase />

      {/* C. COMUNIDAD */}
      <CommunityBand />

      {/* D. CONVIVENCIA Y PRIVACIDAD */}
      <CoexistenceSection />

      {/* E. WHATSAPP Y ESPACIOS DE DIÁLOGO */}
      <WhatsAppSection />

      {/* F. EXPERIENCIAS Y PROVEEDORES EXTERNOS */}
      <PartnersSection compact />

      {/* G. BLOG EDITORIAL */}
      <BlogPreviewSection />

      {/* H. INCORPORACIÓN (+18) */}
      <JoinSection />
    </main>
  );
}
