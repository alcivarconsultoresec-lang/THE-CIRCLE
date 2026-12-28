import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper, Sparkles } from 'lucide-react';

type NewsItem = {
  id: string; category: string; date: string; title: string; excerpt: string;
  image: string; body: string[]; featured?: boolean;
};

const newsItems: NewsItem[] = [
  {
    id: 'agenda-internacional',
    category: 'Agenda internacional', date: 'Selección editorial',
    title: 'Fiestas liberales, encuentros y experiencias alrededor del mundo',
    excerpt: 'Una cartelera para descubrir propuestas, clubes, festivales y encuentros adultos fuera de Chile. Publicamos fechas y condiciones solo cuando están confirmadas.',
    image: '/assets/editorial/swingers-editorial.webp', featured: true,
    body: [
      'Esta sección reúne propuestas públicas de la escena liberal internacional: fiestas, encuentros, festivales, clubes y experiencias para adultos.',
      'Cada publicación debe identificar a su organizador, ciudad, fecha, condiciones de acceso y enlace oficial. THE CIRCLE no presenta una actividad como confirmada si esos datos no han sido verificados.',
      'La agenda es informativa. La asistencia, las reservas y las condiciones de cada actividad corresponden a sus organizadores.'
    ]
  },
  {
    id: 'partners',
    category: 'Partners', date: 'Espacio para colaboradores',
    title: 'Marcas y espacios que forman parte de la escena adulta',
    excerpt: 'Artículos, entrevistas y propuestas de partners vinculados al ocio adulto, el bienestar íntimo, la hospitalidad y las experiencias liberales.',
    image: '/assets/editorial/hedonismo-mesa.webp',
    body: [
      'Aquí publicamos contenido identificado de marcas, espacios y colaboradores que trabajan en la industria adulta.',
      'Los artículos patrocinados se identificarán como colaboración o contenido de partner. La información comercial no se presentará como recomendación independiente.',
      'Cada colaboración debe aportar información útil, una propuesta concreta o una perspectiva relevante para la comunidad.'
    ]
  },
  {
    id: 'industria',
    category: 'Industria', date: 'Actualidad sectorial',
    title: 'Lo que está cambiando en la industria del placer',
    excerpt: 'Novedades de espacios, plataformas, tendencias, tecnología y negocios que mueven el ecosistema adulto.',
    image: '/assets/editorial/cultura-seda.webp',
    body: [
      'Este espacio sigue la actualidad de la industria: aperturas, cierres, nuevos formatos de experiencias, plataformas, innovación y cambios culturales.',
      'Priorizamos fuentes identificables y distinguimos hechos confirmados, anuncios comerciales y opiniones.',
      'El objetivo es ofrecer contexto sobre el ecosistema adulto, no convertir esta sección en un blog de consejos personales.'
    ]
  },
  {
    id: 'productos',
    category: 'Productos', date: 'Novedades y lanzamientos',
    title: 'Objetos, tecnología y novedades para explorar el deseo',
    excerpt: 'Lanzamientos y productos de la industria íntima: diseño, tecnología, accesorios y propuestas de marcas especializadas.',
    image: '/assets/editorial/fetichismos-editorial.webp',
    body: [
      'Presentamos productos y lanzamientos de marcas del sector adulto, con información sobre sus características, disponibilidad y procedencia.',
      'Cuando exista una relación comercial, patrocinio o enlace afiliado, se indicará de forma visible.',
      'Las reseñas deberán separar las especificaciones del fabricante de la experiencia de uso y de la opinión editorial.'
    ]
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
    <section className="tc-news-widget" aria-label="Noticias destacadas de THE CIRCLE">
      <button type="button" className="tc-news-widget__stage" onClick={onOpen} style={{ backgroundImage: `linear-gradient(90deg,rgba(20,13,18,.92) 0%,rgba(25,15,21,.78) 48%,rgba(25,15,21,.18) 100%),url("${item.image}")` }}>
        <span className="tc-news-widget__top"><span className="tc-news-widget__live"><i /> THE CIRCLE NEWS</span><span className="tc-news-widget__count">0{active + 1} / 0{slides.length}</span></span>
        <span className="tc-news-widget__content" key={item.id}><span className="tc-news-widget__category">{item.category} · {item.date}</span><strong>{item.title}</strong><span className="tc-news-widget__excerpt">{item.excerpt}</span><span className="tc-news-widget__cta">Descubrir la noticia <ArrowRight size={16} /></span></span>
        <span className="tc-news-widget__bottom"><span className="tc-news-widget__progress">{slides.map((slide, index) => <i key={slide.id} className={index === active ? 'is-active' : ''} />)}</span><span className="tc-news-widget__hint">AGENDA · INDUSTRIA · PARTNERS</span></span>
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
      <button type="button" className="tc-news__back" onClick={() => { setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><ArrowLeft size={17} /> Volver a Noticias</button>
      <article className="tc-news-article">
        <div className="tc-news-article__meta"><span>{selected.category}</span><span><CalendarDays size={14} /> {selected.date}</span></div>
        <div className="tc-news-article__hero"><img src={selected.image} alt="" /></div>
        <h1>{selected.title}</h1>
        <p className="tc-news-article__lead">{selected.excerpt}</p>
        <div className="tc-news-article__body">{selected.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className="tc-news-article__signature"><span>THE CIRCLE NEWS</span><span>Actualidad de nuestra comunidad</span></div>
      </article>
      <div className="tc-news__more"><span className="tc-eyebrow">SIGUE AL DÍA</span><h2>Más noticias de THE CIRCLE</h2><button type="button" onClick={() => setSelected(null)}>Volver al índice <ArrowRight size={16} /></button></div>
    </section>
  );

  const featured = newsItems.find(item => item.featured) || newsItems[0];
  return (
    <section className="tc-news">
      <header className="tc-news__header">
        <div><span className="tc-eyebrow">AGENDA, INDUSTRIA Y MARCAS DEL ECOSISTEMA</span><h1>THE CIRCLE <em>NEWS</em></h1><p>Fiestas y encuentros internacionales, novedades de la industria, productos y colaboraciones comerciales identificadas.</p></div>
        <span className="tc-news__mark"><Newspaper size={34} /></span>
      </header>
      <div className="tc-news__section-label"><span><Sparkles size={15} /> DESTACADO</span><span>{featured.date}</span></div>
      <button type="button" className="tc-news-featured" onClick={() => { setSelected(featured); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className="tc-news-featured__image"><img src={featured.image} alt="" /><span>THE CIRCLE / NEWS</span></span>
        <span className="tc-news-featured__copy"><span className="tc-news-kicker">{featured.category}</span><strong>{featured.title}</strong><span>{featured.excerpt}</span><b>Leer noticia <ArrowRight size={16} /></b></span>
      </button>
      <div className="tc-news__list-heading"><div><span className="tc-eyebrow">FIESTAS · PARTNERS · INDUSTRIA · PRODUCTOS</span><h2>Agenda y actualidad</h2></div><span>{newsItems.length} publicaciones</span></div>
      <div className="tc-news-grid">
        {newsItems.filter(item => item.id !== featured.id).map(item => (
          <article className="tc-news-card" key={item.id}>
            <button type="button" className="tc-news-card__open" onClick={() => { setSelected(item); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <span className="tc-news-card__image"><img src={item.image} alt="" loading="lazy" /></span>
              <span className="tc-news-card__copy"><span className="tc-news-kicker">{item.category} · {item.date}</span><strong>{item.title}</strong><span>{item.excerpt}</span><b>Leer más <ArrowRight size={15} /></b></span>
            </button>
          </article>
        ))}
      </div>
      <p className="tc-news__note">Noticias reúne agenda de fiestas, artículos de partners, actualidad sectorial y lanzamientos. Los eventos y datos comerciales deben llevar fuente y verificación.</p>
    </section>
  );
}
