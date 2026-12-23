import { motion } from 'framer-motion';
import { SECTION_PHOTOS, WHATSAPP_NORMS } from '../data/circleData';
import { RevealImage } from './RevealImage';

export function WhatsAppSection() {
  return (
    <section id="whatsapp" className="whatsapp" aria-labelledby="whatsapp-heading">
      <div className="container">
        <div className="whatsapp-grid">
          <div className="whatsapp-copy">
            <span className="label-micro section-kicker on-dark">Espacios oficiales · WhatsApp</span>
            <h2 id="whatsapp-heading" className="whatsapp-title">
              El diálogo cotidiano
              <span className="serif-italic" style={{ display: 'block', color: 'var(--coral-soft)' }}>
                también tiene reglas claras.
              </span>
            </h2>
            <p className="whatsapp-lead">
              Los espacios oficiales de WhatsApp funcionan como punto de conversación y coordinación para miembros admitidos. Su organización interna y modalidades de acceso se informan únicamente tras aprobar la solicitud de ingreso.
            </p>

            <div className="whatsapp-norms">
              {WHATSAPP_NORMS.map((norm, idx) => (
                <motion.div
                  key={norm.title}
                  className="whatsapp-norm-item"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <h3>{norm.title}</h3>
                  <p>{norm.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="whatsapp-visual">
            <RevealImage
              src={SECTION_PHOTOS.whatsapp}
              alt="Persona adulta descansando en terraza soleada con café y teléfono en mano"
              className="whatsapp-photo"
              parallaxOffset={24}
            />
            <div className="whatsapp-note">
              <span className="label-micro" style={{ color: 'var(--coral-soft)' }}>
                Transparencia operativa
              </span>
              <p>
                No publicamos enlaces abiertos ni detallamos aquí estructuras internas de grupos o permisos hasta su definición operativa definitiva para miembros aprobados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
