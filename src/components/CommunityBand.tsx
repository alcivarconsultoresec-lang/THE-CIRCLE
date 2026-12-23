import { motion } from 'framer-motion';
import { asset, COMMUNITY_DIMENSIONS } from '../data/circleData';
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
                Formas libres de encontrarse.
              </span>
            </h2>
          </div>

          <p className="community-intro">
            Ni una vitrina de lujo ni un club cerrado al molde único. Aquí caben personas solas, parejas, vínculos abiertos y distintas edades adultas unidas por la curiosidad y el respeto.
          </p>
        </div>

        <div className="community-mosaic">
          <div>
            <RevealImage
              src={asset('/assets/editorial/swingers-editorial.webp')}
              alt="Encuentro espontáneo entre adultos diversos compartiendo conversación y vino"
              className="mosaic-plate-a"
              parallaxOffset={22}
            />
            <div className="mosaic-caption label-micro">
              <span>Conversación & complicidad</span>
              <span>01</span>
            </div>
          </div>

          <div>
            <RevealImage
              src={asset('/assets/editorial/santiago-velas.webp')}
              alt="Atmósfera de atardecer andino y velas en una terraza en Santiago"
              className="mosaic-plate-b"
              parallaxOffset={34}
              delay={0.08}
            />
            <div className="mosaic-caption label-micro">
              <span>Santiago al caer la luz</span>
              <span>02</span>
            </div>
          </div>

          <div>
            <RevealImage
              src={asset('/assets/editorial/cultura-seda.webp')}
              alt="Pliegues de seda marfil y terracota con luz oblicua"
              className="mosaic-plate-c"
              parallaxOffset={26}
              delay={0.14}
            />
            <div className="mosaic-caption label-micro">
              <span>Tacto, calma & estética</span>
              <span>03</span>
            </div>
          </div>
        </div>

        <div className="community-principles">
          {COMMUNITY_DIMENSIONS.map((item, idx) => (
            <motion.div
              key={item.label}
              className="principle-row"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="label-micro" style={{ color: 'var(--coral)' }}>
                0{idx + 1}
              </span>
              <h3 className="principle-title">{item.label}</h3>
              <p className="principle-note">{item.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
