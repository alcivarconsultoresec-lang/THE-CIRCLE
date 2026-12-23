import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-creative';
import { SUBGROUP_DIMENSIONS } from '../data/circleData';
import { EditorialPlate } from './EditorialPlate';

export function InterestShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const current = SUBGROUP_DIMENSIONS[activeIndex];

  const selectIndex = (index: number) => {
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
  };

  const handlePrev = () => {
    const next = (activeIndex - 1 + SUBGROUP_DIMENSIONS.length) % SUBGROUP_DIMENSIONS.length;
    selectIndex(next);
  };

  const handleNext = () => {
    const next = (activeIndex + 1) % SUBGROUP_DIMENSIONS.length;
    selectIndex(next);
  };

  return (
    <section
      id="intereses"
      className="interests"
      aria-labelledby="interests-heading"
      style={{
        backgroundColor: current.surface,
        color: current.ink,
        ['--active-rule' as string]: current.ruleColor,
      }}
    >
      <div className="container">
        <div className="interests-header">
          <div>
            <span
              className="label-micro section-kicker"
              style={{ color: current.accent === '#FAF4E1' ? current.ink : current.accent }}
            >
              Intereses y exploración
            </span>
            <h2 id="interests-heading" className="interests-title">
              Cinco órbitas.
              <span className="serif-italic" style={{ display: 'block', marginTop: '0.06em' }}>
                Una misma curiosidad.
              </span>
            </h2>
          </div>

          <p className="label-micro" style={{ margin: 0, color: current.mutedInk }}>
            {current.index} / 0{SUBGROUP_DIMENSIONS.length} · {current.moodLabel}
          </p>
        </div>

        {/* Interactive Subgroup Tabs */}
        <div className="interests-tabs" role="tablist" aria-label="Subgrupos de THE CIRCLE">
          {SUBGROUP_DIMENSIONS.map((dim, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={dim.id}
                id={`tab-interest-${dim.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                className={`interest-tab ${active ? 'is-active' : ''}`}
                onClick={() => selectIndex(idx)}
              >
                <span>{dim.index}</span>
                <span>{dim.title}</span>
                {active && (
                  <motion.span
                    layoutId="interest-tab-underline"
                    className="interest-tab-underline"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Creative Effect Photographic Carousel + Official Subgroup Identity */}
        <div className="interest-stage">
          <div className="interest-swiper-wrap">
            <Swiper
              modules={[EffectCreative, Keyboard]}
              effect="creative"
              speed={750}
              keyboard={{ enabled: true }}
              creativeEffect={{
                prev: { shadow: true, translate: ['-18%', 0, -1], opacity: 0.55 },
                next: { translate: ['100%', 0, 0] },
              }}
              onSwiper={(s) => {
                swiperRef.current = s;
              }}
              onSlideChange={(s) => setActiveIndex(s.activeIndex)}
              aria-label="Galería de subgrupos de THE CIRCLE"
            >
              {SUBGROUP_DIMENSIONS.map((dim, idx) => (
                <SwiperSlide key={dim.id}>
                  <div className="interest-slide-media">
                    {dim.photoSrc ? (
                      <img
                        src={dim.photoSrc}
                        alt={dim.photoAlt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    ) : (
                      <EditorialPlate
                        index={dim.index}
                        label={dim.title}
                        bg={dim.surface === '#1A1A1A' ? '#24211F' : '#1A1A1A'}
                        ink="#FAF4E1"
                        accent={dim.id === 'voyeurismo' ? '#E86348' : '#F06848'}
                        motif={dim.id === 'voyeurismo' ? 'arch' : 'orbit'}
                      />
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="interest-side">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start' }}
              >
                <div className="interest-emblem">
                  <img
                    src={current.logoSrc}
                    alt={`Logotipo oficial del subgrupo ${current.title} — ${current.subtitle}`}
                    loading="lazy"
                  />
                </div>

                <div>
                  <span className="label-micro" style={{ color: current.mutedInk }}>
                    {current.subtitle}
                  </span>
                  <h3 className="interest-name">{current.title}</h3>
                </div>

                <p className="interest-tagline">{current.tagline}</p>

                <p className="interest-desc" style={{ color: current.mutedInk }}>
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="interest-controls">
              <button
                type="button"
                id="interest-prev-btn"
                className="circle-arrow-btn"
                onClick={handlePrev}
                aria-label="Subgrupo anterior"
              >
                <ArrowLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                id="interest-next-btn"
                className="circle-arrow-btn"
                onClick={handleNext}
                aria-label="Siguiente subgrupo"
              >
                <ArrowRight size={18} strokeWidth={1.6} />
              </button>
              <span className="label-micro" style={{ marginLeft: '0.4rem', color: current.mutedInk }}>
                Desliza o usa flechas
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
