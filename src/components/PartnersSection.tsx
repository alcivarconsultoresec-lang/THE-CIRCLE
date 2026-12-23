import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_SLOTS } from '../data/circleData';
import { EditorialPlate } from './EditorialPlate';

type OriginFilter = 'todas' | 'partner' | 'propia';

interface PartnersSectionProps {
  compact?: boolean;
}

export function PartnersSection({ compact = false }: PartnersSectionProps) {
  const [filter, setFilter] = useState<OriginFilter>('todas');

  const filtered =
    filter === 'todas'
      ? EXPERIENCE_SLOTS
      : EXPERIENCE_SLOTS.filter((slot) => slot.origin === filter);

  return (
    <section id="experiencias" className="partners" aria-labelledby="partners-heading">
      <div className="container">
        <div className="partners-head">
          <div>
            <span className="label-micro section-kicker">Experiencias y proveedores externos</span>
            <h2 id="partners-heading" className="partners-title">
              Primero la comunidad.
              <span className="serif-italic" style={{ display: 'block', color: 'var(--cobalt)' }}>
                Después el puente con terceros.
              </span>
            </h2>
          </div>

          <div className="partners-model-box">
            <div className="model-stage-line">
              <strong>Etapa 01</strong>
              <span>Consolidamos la comunidad y sus normas de convivencia. Hoy no operamos recintos propios ni vendemos entradas.</span>
            </div>
            <div className="model-stage-line">
              <strong>Etapa 02</strong>
              <span>Conectaremos a miembros con actividades de <em>proveedores externos</em>, dejando siempre clara su autoría y responsabilidad independiente.</span>
            </div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter-group" role="tablist" aria-label="Filtrar por tipo de experiencia">
            {(
              [
                { id: 'todas', label: 'Todas las líneas' },
                { id: 'partner', label: 'Proveedores externos' },
                { id: 'propia', label: 'Actividades THE CIRCLE' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                id={`filter-exp-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-btn ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {compact && (
            <Link to="/partners" className="ed-link" id="partners-more-link">
              Ver marco de alianzas <ArrowUpRight size={14} />
            </Link>
          )}
        </div>

        <motion.div layout className="partners-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((slot) => (
              <motion.article
                key={slot.id}
                layout
                className="exp-item"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="exp-media">
                  {slot.imageSrc ? (
                    <img
                      src={slot.imageSrc}
                      alt={slot.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <EditorialPlate
                      index={slot.origin === 'partner' ? 'EXT' : 'TC'}
                      label={slot.category}
                      bg={slot.plateBg}
                      ink="#FAF4E1"
                      accent={slot.plateAccent}
                      motif={slot.origin === 'partner' ? 'arch' : 'orbit'}
                    />
                  )}
                  <span
                    className={`exp-tag ${slot.origin === 'partner' ? 'is-partner' : 'is-propia'}`}
                  >
                    {slot.originLabel}
                  </span>
                </div>

                <div className="exp-meta label-micro">
                  <span>{slot.category}</span>
                  <span>{slot.origin === 'partner' ? 'Terceros' : 'Futura'}</span>
                </div>

                <h3 className="exp-title">{slot.title}</h3>
                <p className="exp-summary">{slot.summary}</p>
                <span className="exp-status">{slot.status}</span>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
