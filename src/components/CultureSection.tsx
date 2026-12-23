import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ESSAYS, type EssayItem } from '../data/circleData';

interface CultureSectionProps {
  showAllLink?: boolean;
}

export function CultureSection({ showAllLink = true }: CultureSectionProps) {
  const [activeEssay, setActiveEssay] = useState<EssayItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEssay(null);
    };
    if (activeEssay) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeEssay]);

  return (
    <section id="cultura" className="culture" aria-labelledby="culture-heading">
      <div className="container">
        <div className="culture-head">
          <div>
            <span className="label-micro section-kicker on-dark">Cultura & contenido</span>
            <h2 id="culture-heading" className="culture-title">
              Leer el deseo.
              <span className="serif-italic" style={{ display: 'block', color: 'var(--cream)' }}>
                Pensar el encuentro.
              </span>
            </h2>
          </div>

          {showAllLink && (
            <Link to="/cultura" className="ed-link" style={{ color: 'var(--ivory)' }}>
              Abrir archivo editorial <ArrowUpRight size={14} />
            </Link>
          )}
        </div>

        <div className="essays-grid">
          {ESSAYS.map((essay, idx) => (
            <motion.button
              key={essay.id}
              id={`essay-trigger-${essay.id}`}
              type="button"
              className="essay-card"
              onClick={() => setActiveEssay(essay)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="essay-media">
                <img
                  src={essay.imageSrc}
                  alt={essay.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="essay-meta label-micro">
                <span style={{ color: essay.accent === '#00388B' ? '#95B5E8' : 'var(--coral-soft)' }}>
                  {essay.index} · {essay.category}
                </span>
                <span>{essay.readingTime}</span>
              </div>

              <h3 className="essay-title">{essay.title}</h3>
              <p className="essay-excerpt">{essay.excerpt}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Editorial Reading Drawer */}
      <AnimatePresence>
        {activeEssay && (
          <motion.div
            className="reader-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-article-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEssay(null)}
          >
            <motion.article
              className="reader-sheet"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reader-top">
                <span className="label-micro" style={{ color: 'var(--burnt)' }}>
                  {activeEssay.index} · {activeEssay.category} · {activeEssay.readingTime}
                </span>
                <button
                  type="button"
                  id="reader-close-btn"
                  className="circle-arrow-btn"
                  aria-label="Cerrar artículo"
                  onClick={() => setActiveEssay(null)}
                  style={{ width: 38, height: 38 }}
                >
                  <X size={16} />
                </button>
              </div>

              <img
                src={activeEssay.imageSrc}
                alt={activeEssay.imageAlt}
                className="reader-img"
              />

              <h3 id="reader-article-title" className="reader-title">
                {activeEssay.title}
              </h3>

              <div className="reader-body">
                {activeEssay.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
