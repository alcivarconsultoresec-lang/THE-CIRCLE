import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMMUNITY_DIMENSIONS, SECTION_PHOTOS } from '../data/circleData';
import { RevealImage } from './RevealImage';

export function CommunityBand() {
  return (
    <section id="comunidad" className="community" aria-labelledby="community-heading">
      <div className="container">
        <div className="community-top">
          <div>
            <span className="label-micro section-kicker on-dark">Comunidad</span>
            <h2 id="community-heading" className="community-title">
              Cuerpos distintos.
              <span className="serif-italic" style={{ display: 'block', color: 'var(--coral-soft)' }}>
                Participación sin presión.
              </span>
            </h2>
          </div>

          <p className="community-intro">
            THE CIRCLE es una comunidad adulta (+18), curada y participativa. Su membresía inicial es gratuita mediante solicitud y aprobación, y formar parte de ella no garantiza citas, pareja ni acceso automático a experiencias particulares.
          </p>
        </div>

        <div className="community-mosaic community-mosaic-two">
          <div>
            <RevealImage
              src={SECTION_PHOTOS.communityPrimary}
              alt="Adultos diversos compartiendo mesa, vino y conversación genuina en Santiago"
              className="mosaic-plate-a"
              parallaxOffset={22}
            />
            <div className="mosaic-caption label-micro">
              <span>Encuentro & conversación</span>
              <span>01</span>
            </div>
          </div>

          <div>
            <RevealImage
              src={SECTION_PHOTOS.communitySecondary}
              alt="Personas adultas riendo juntas en una terraza al atardecer frente a la cordillera"
              className="mosaic-plate-b"
              parallaxOffset={30}
              delay={0.08}
            />
            <div className="mosaic-caption label-micro">
              <span>Pertenencia & diversidad real</span>
              <span>02</span>
            </div>
          </div>
        </div>

        <div className="community-dimensions">
          {COMMUNITY_DIMENSIONS.map((dim, idx) => (
            <motion.div
              key={dim.label}
              className="dimension-item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>{dim.label}</h3>
              <p>{dim.note}</p>
            </motion.div>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
          <Link to="/miembros" className="btn-solid" id="community-enter-btn">Entrar al espacio de miembros</Link>
        </div>
      </div>
    </section>
  );
}
