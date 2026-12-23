import { motion } from 'framer-motion';
import { COEXISTENCE_PRINCIPLES, SECTION_PHOTOS } from '../data/circleData';
import { RevealImage } from './RevealImage';

export function CoexistenceSection() {
  return (
    <section id="convivencia" className="coexistence" aria-labelledby="coexistence-heading">
      <div className="container">
        <div className="coexistence-grid">
          <div className="coexistence-visual">
            <RevealImage
              src={SECTION_PHOTOS.coexistence}
              alt="Dos personas adultas conversando de cerca con escucha atenta y confianza en un espacio cálido"
              className="coexistence-photo"
              parallaxOffset={22}
            />
            <p className="coexistence-caption label-micro">
              Autonomía · Consentimiento · Discreción mutua
            </p>
          </div>

          <div className="coexistence-copy">
            <span className="label-micro section-kicker">Convivencia y privacidad</span>
            <h2 id="coexistence-heading" className="coexistence-title">
              La libertad solo existe
              <span className="serif-italic" style={{ display: 'block', color: 'var(--burnt)' }}>
                donde los límites son reales.
              </span>
            </h2>
            <p className="coexistence-lead">
              Participar en THE CIRCLE implica aceptar un marco común de respeto, autonomía y reserva. El consentimiento no es un trámite previo: es la condición permanente de cada conversación y encuentro.
            </p>

            <div className="coexistence-list">
              {COEXISTENCE_PRINCIPLES.map((item, idx) => (
                <motion.article
                  key={item.index}
                  className="coexistence-item"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="label-micro coexistence-idx">{item.index}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
