import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper, Sparkles, ExternalLink } from 'lucide-react';

type NewsItem = {
  id: string; category: string; date: string; title: string; excerpt: string;
  image: string; body: string[]; featured?: boolean;
  sourceUrl: string; sourceLabel: string; imageCredit: string; imageCreditUrl: string;
};

const newsItems: NewsItem[] = [
  {
    id: 'zipolite-2027',
    category: 'Festival nudista · México', date: '28–31 ENE 2027',
    title: 'Zipolite vuelve a reunir a la comunidad nudista internacional',
    excerpt: 'Cuatro días de playa, yoga al desnudo, vóleibol, juegos, body painting, conciertos y encuentros junto al Pacífico.',
    image: 'https://images.pexels.com/photos/4290084/pexels-photo-4290084.jpeg?cs=srgb&dl=pexels-dihandrea-4290084.jpg&fm=jpg', featured: true,
    body: [
      'El Festival Nudista Internacional de Zipolite se celebrará del 28 al 31 de enero de 2027 en Oaxaca, México. La programación anunciada incluye yoga nudista en Shambala Beach, torneos de vóleibol, juegos de playa, body painting, cenas colectivas, fiestas y conciertos.',
      'Gay Naturists International informa que participa como patrocinador y anuncia actividades propias durante el encuentro. La organización también enlaza el registro de actividades del festival.',
      'La información y las condiciones de participación pueden cambiar. Consulta el anuncio oficial antes de organizar el viaje.'
    ],
    sourceUrl: 'https://www.gaynaturists.org/i4a/headlines/?action=headlineDetails&controller=headlines&id=12',
    sourceLabel: 'Anuncio oficial de GNI',
    imageCredit: 'Dih Andréa · Pexels (imagen ilustrativa, no corresponde al evento)',
    imageCreditUrl: 'https://www.pexels.com/photo/sensuous-nude-couple-joining-hands-graciously-in-outbuilding-4290084/'
  },
  {
    id: 'naturist-volleyball-paris-2027',
    category: 'Encuentro naturista · Francia', date: '24 ABR 2027',
    title: 'Vóleibol naturista internacional y disco al desnudo en París',
    excerpt: 'La Federación Francesa de Naturismo anuncia una jornada deportiva abierta a todos los niveles, que termina con una disco sobre la arena.',
    image: 'https://images.pexels.com/photos/8080278/pexels-photo-8080278.jpeg?cs=srgb&dl=pexels-anna-alexes-18139455-8080278.jpg&fm=jpg',
    body: [
      'La cuarta edición del International Naturist Indoor Beach Volleyball Tournament está anunciada para el 24 de abril de 2027 en Sand Fabrik, París.',
      'La convocatoria acepta participantes de todos los niveles, tanto equipos formados como personas que se inscriban individualmente. La jornada deportiva termina con una disco nudista sobre la arena.',
      'La ficha del evento enlaza la información y las reservas. Revisa disponibilidad, condiciones y requisitos directamente con la organización.'
    ],
    sourceUrl: 'https://events.inf-fni.org/event/international-naturist-indoor-beach-volleyball-tournament-2027/',
    sourceLabel: 'Ficha oficial INF-FNI',
    imageCredit: 'Anna Alexes · Pexels (imagen ilustrativa, no corresponde al evento)',
    imageCreditUrl: 'https://www.pexels.com/photo/sensual-naked-couple-lying-in-bed-on-soft-blanket-8080278/'
  },
  {
    id: 'nudefest-2027',
    category: 'Festival naturista · Reino Unido', date: '6–11 JUL 2027',
    title: 'Nudefest 2027 abre reservas para su festival de verano',
    excerpt: 'Seis días en Somerset con música, comedia, actividades al aire libre, encuentros y vida naturista en Thorney Lakes.',
    image: 'https://images.pexels.com/photos/29474750/pexels-photo-29474750.jpeg?cs=srgb&dl=pexels-luxo-filler-126284417-29474750.jpg&fm=jpg',
    body: [
      'Nudefest, organizado por British Naturism, vuelve del 6 al 11 de julio de 2027 a Thorney Lakes, Langport, Somerset. La organización ya abrió las reservas.',
      'El programa anunciado incluye música en vivo, comedia, actividades al aire libre, talleres y espacios para compartir la experiencia naturista.',
      'La venta, los alojamientos disponibles y las condiciones se gestionan en la página oficial del festival.'
    ],
    sourceUrl: 'https://www.nakedtickets.co.uk/nudefest',
    sourceLabel: 'Reservas y programa oficial',
    imageCredit: 'LUXO Filler · Pexels (imagen ilustrativa, no corresponde al evento)',
    imageCreditUrl: 'https://www.pexels.com/photo/artistic-nude-photography-with-soft-lighting-29474750/'
  },
  {
    id: 'bodyfest-2027',
    category: 'Retiro naturista · Canadá', date: '23–25 JUL 2027',
    title: 'Bodyfest: tres días de actividades y convivencia al natural',
    excerpt: 'Bare Oaks y Naked Club anuncian un fin de semana de movimiento, talleres, música, danza, arte corporal y vida al aire libre cerca de Toronto.',
    image: 'https://images.pexels.com/photos/7693777/pexels-photo-7693777.jpeg?cs=srgb&dl=pexels-koolshooters-7693777.jpg&fm=jpg',
    body: [
      'Bodyfest 2027 está anunciado para el 23 al 25 de julio en Bare Oaks Naturist Park, al norte de Toronto. La propuesta reúne actividades de cuerpo y movimiento, talleres, danza, música, arte corporal, fotografía y convivencia naturista.',
      'La organización recomienda llegar el viernes para instalarse y participar en la bienvenida social. El programa y las indicaciones para asistentes se publican en la web oficial.',
      'Consulta allí las condiciones de acceso, alojamiento y compra de entradas.'
    ],
    sourceUrl: 'https://bodyfest.org/',
    sourceLabel: 'Web oficial de Bodyfest',
    imageCredit: 'KoolShooters · Pexels (imagen ilustrativa, no corresponde al evento)',
    imageCreditUrl: 'https://www.pexels.com/photo/a-nude-man-and-woman-filled-with-oil-hugging-7693777/'
  },
  {
    id: 'gni-gathering-2027',
    category: 'Encuentro naturista · Estados Unidos', date: '20–29 AGO 2027',
    title: 'GNI Gathering 2027: diez días de campamento nudista en Pennsylvania',
    excerpt: 'El encuentro anual de Gay Naturists International anuncia actividades, piscinas, deportes, talleres, fiestas y alojamiento en cabañas.',
    image: 'https://images.pexels.com/photos/25663/pexels-photo.jpg?cs=srgb&dl=pexels-reneterp-25663.jpg&fm=jpg',
    body: [
      'Gay Naturists International anuncia su Gathering 2027 del 20 al 29 de agosto en la región de Poconos, Pennsylvania. La organización lo presenta como un campamento nudista de varios días con asistentes de distintos países.',
      'Entre las actividades descritas aparecen piscinas, gimnasio, yoga, kayak, caminatas, vóleibol, talleres, fiestas temáticas y baile nudista. La inscripción se abrirá en febrero de 2027, según el anuncio publicado.',
      'Consulta la página oficial para confirmar sede, alojamiento, requisitos y apertura de reservas.'
    ],
    sourceUrl: 'https://www.gaynaturists.org/',
    sourceLabel: 'Web oficial de GNI',
    imageCredit: 'René Terp · Pexels (imagen ilustrativa, no corresponde al evento)',
    imageCreditUrl: 'https://www.pexels.com/photo/naked-woman-photo-25663/'
  }
];

export function NewsTickerWidget({ onOpen }: { onOpen: () => void }) {
  const [active, setActive] = useState(0);
  const slides = newsItems;
  useEffect(() => {
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 5600);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  const item = slides[active];
  return (
    <section className="tc-news-widget" aria-label="Agenda destacada de THE CIRCLE">
      <button type="button" className="tc-news-widget__stage" onClick={onOpen} style={{ backgroundImage: `linear-gradient(90deg,rgba(20,13,18,.92) 0%,rgba(25,15,21,.78) 48%,rgba(25,15,21,.18) 100%),url("${item.image}")` }}>
        <span className="tc-news-widget__top"><span className="tc-news-widget__live"><i /> CIRCLE / AGENDA</span><span className="tc-news-widget__count">0{active + 1} / 0{slides.length}</span></span>
        <span className="tc-news-widget__content" key={item.id}><span className="tc-news-widget__category">{item.category} · {item.date}</span><strong>{item.title}</strong><span className="tc-news-widget__excerpt">{item.excerpt}</span><span className="tc-news-widget__cta">Ver detalles y fuente <ArrowRight size={16} /></span></span>
        <span className="tc-news-widget__bottom"><span className="tc-news-widget__progress">{slides.map((slide, index) => <i key={slide.id} className={index === active ? 'is-active' : ''} />)}</span><span className="tc-news-widget__hint">EVENTOS ADULTOS · AGENDA INTERNACIONAL</span></span>
      </button>
      <div className="tc-news-widget__controls" aria-label="Controles de noticias">
        <button type="button" aria-label="Noticia anterior" onClick={() => setActive(current => (current - 1 + slides.length) % slides.length)}><ArrowLeft size={15} /></button>
        <button type="button" aria-label="Siguiente noticia" onClick={() => setActive(current => (current + 1) % slides.length)}><ArrowRight size={15} /></button>
      </div>
    </section>
  );
}

export function NewsPage() {
  const [selected, setSelected] = useState<NewsItem | null>(null);

  if (selected) return (
    <section className="tc-news tc-news--reading">
      <button type="button" className="tc-news__back" onClick={() => { setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><ArrowLeft size={17} /> Volver a Agenda</button>
      <article className="tc-news-article">
        <div className="tc-news-article__meta"><span>{selected.category}</span><span><CalendarDays size={14} /> {selected.date}</span></div>
        <div className="tc-news-article__hero"><img src={selected.image} alt="" /></div>
        <p className="tc-news-article__image-credit">Fotografía: <a href={selected.imageCreditUrl} target="_blank" rel="noreferrer">{selected.imageCredit}</a></p>
        <h1>{selected.title}</h1>
        <p className="tc-news-article__lead">{selected.excerpt}</p>
        <div className="tc-news-article__body">{selected.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <a className="tc-news-article__source" href={selected.sourceUrl} target="_blank" rel="noreferrer"><span>{selected.sourceLabel}</span><ExternalLink size={16}/></a>
        <div className="tc-news-article__signature"><span>AGENDA INTERNACIONAL</span><span>Actualidad externa · Fuente original</span></div>
      </article>
      <div className="tc-news__more"><span className="tc-eyebrow">SIGUE AL DÍA</span><h2>Más encuentros por descubrir</h2><button type="button" onClick={() => setSelected(null)}>Volver a la agenda <ArrowRight size={16} /></button></div>
    </section>
  );

  const featured = newsItems.find(item => item.featured) || newsItems[0];
  return (
    <section className="tc-news">
      <header className="tc-news__header">
        <div><span className="tc-eyebrow">FIESTAS · ENCUENTROS · NATURISMO · SWINGING</span><h1>AGENDA <em>INTERNACIONAL</em></h1><p>Noticias verificables del circuito adulto: festivales, fiestas, encuentros y novedades de la industria. Información externa con fecha y fuente.</p></div>
        <span className="tc-news__mark"><Newspaper size={34} /></span>
      </header>
      <div className="tc-news__section-label"><span><Sparkles size={15} /> PRÓXIMOS ENCUENTROS</span><span>5 eventos anunciados para 2027</span></div>
      <button type="button" className="tc-news-featured" onClick={() => { setSelected(featured); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className="tc-news-featured__image"><img src={featured.image} alt="" /><span>AGENDA INTERNACIONAL / FUENTE</span></span>
        <span className="tc-news-featured__copy"><span className="tc-news-kicker">{featured.category} · {featured.date}</span><strong>{featured.title}</strong><span>{featured.excerpt}</span><b>Ver evento <ArrowRight size={16} /></b></span>
      </button>
      <div className="tc-news__list-heading"><div><span className="tc-eyebrow">FUENTES OFICIALES ENLAZADAS</span><h2>Más fechas para guardar</h2></div><span>{newsItems.length - 1} eventos</span></div>
      <div className="tc-news-grid">
        {newsItems.filter(item => item.id !== featured.id).map(item => (
          <article className="tc-news-card" key={item.id}>
            <button type="button" className="tc-news-card__open" onClick={() => { setSelected(item); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <span className="tc-news-card__image"><img src={item.image} alt="" loading="lazy" /><span className="tc-news-card__date">{item.date}</span></span>
              <span className="tc-news-card__copy"><span className="tc-news-kicker">{item.category}</span><strong>{item.title}</strong><span>{item.excerpt}</span><b>Ver detalles <ArrowRight size={15} /></b></span>
            </button>
          </article>
        ))}
      </div>
      <p className="tc-news__note">AGENDA: información de terceros, no relatos de THE CIRCLE. Las fotografías son ilustrativas; fechas y condiciones deben confirmarse con cada organizador.</p>
    </section>
  );
}
