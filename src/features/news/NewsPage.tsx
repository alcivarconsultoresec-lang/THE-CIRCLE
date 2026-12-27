import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper, Sparkles } from 'lucide-react';

type NewsItem = {
  id: string; category: string; date: string; title: string; excerpt: string;
  image: string; body: string[]; featured?: boolean;
};

const newsItems: NewsItem[] = [
  {
    id: 'bienvenida',
    category: 'Comunicado', date: 'Diciembre 2026',
    title: 'THE CIRCLE: una comunidad que se construye en conjunto',
    excerpt: 'Abrimos un espacio para conectar curiosidad, conversación y experiencias desde el respeto y la libertad de cada persona.',
    image: '/assets/editorial/hero-santiago.webp', featured: true,
    body: [
      'THE CIRCLE inicia una nueva etapa como comunidad digital para personas adultas en Santiago. Queremos que este espacio crezca con las voces, intereses y aportes de quienes participan.',
      'La propuesta combina conversación, contenidos, conexiones y descubrimiento. No hay una única manera de participar: cada persona decide qué compartir, qué explorar y cuáles son sus límites.',
      'La convivencia se basa en el consentimiento, el respeto, la privacidad y la responsabilidad compartida. La comunidad se construye entre todas las personas que la integran.'
    ]
  },
  {
    id: 'convivencia',
    category: 'Comunidad', date: 'Diciembre 2026',
    title: 'La experiencia empieza por cómo nos tratamos',
    excerpt: 'Un recordatorio sobre las reglas que hacen posible una comunidad abierta, diversa y respetuosa.',
    image: '/assets/editorial/convivencia-respeto.webp',
    body: [
      'Una comunidad interesante necesita algo más que publicaciones: necesita confianza. Eso implica conversar sin hostigar, respetar los límites y aceptar que cada persona puede cambiar de opinión.',
      'No se permiten la exposición de datos privados, la difusión de imágenes ajenas sin autorización, el acoso ni el contenido sexual no solicitado.',
      'Si una interacción cruza un límite, utiliza las herramientas de denuncia disponibles. Cuidar el espacio es una tarea colectiva.'
    ]
  },
  {
    id: 'privacidad',
    category: 'Seguridad', date: 'Diciembre 2026',
    title: 'Tu privacidad también forma parte de la experiencia',
    excerpt: 'Comparte con criterio: tú decides qué mostrar, cuándo hacerlo y con quién.',
    image: '/assets/editorial/cultura-manos.webp',
    body: [
      'Antes de publicar una fotografía o un dato personal, revisa qué información puede revelar. Evita incluir ubicaciones, documentos o información de terceras personas.',
      'Ver una imagen no autoriza a guardarla, capturarla ni reenviarla. Cualquier uso adicional requiere permiso de quien aparece en ella.',
      'Si detectas una vulneración de privacidad, repórtala para que el equipo pueda revisarla.'
    ]
  },
  {
    id: 'participacion',
    category: 'Participación', date: 'Diciembre 2026',
    title: '¿Qué te gustaría encontrar en THE CIRCLE?',
    excerpt: 'Las conversaciones, preguntas e ideas de los miembros ayudan a orientar los próximos contenidos.',
    image: '/assets/editorial/comunidad-movimiento.webp',
    body: [
      'THE CIRCLE quiere ser una comunidad viva, no una cartelera estática. Por eso, las ideas y preguntas de sus miembros son parte central de su evolución.',
      'Puedes abrir conversaciones, proponer temas y compartir perspectivas. Procura hacerlo desde el respeto y sin asumir que todas las personas buscan lo mismo.',
      'La programación de contenidos y novedades se irá construyendo a partir de la participación real de la comunidad.'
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
        <span className="tc-news-widget__bottom"><span className="tc-news-widget__progress">{slides.map((slide, index) => <i key={slide.id} className={index === active ? 'is-active' : ''} />)}</span><span className="tc-news-widget__hint">ACTUALIDAD DE NUESTRA COMUNIDAD</span></span>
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
        <div><span className="tc-eyebrow">EL CANAL OFICIAL DE LA COMUNIDAD</span><h1>THE CIRCLE <em>NEWS</em></h1><p>Noticias, anuncios, historias y novedades que nacen dentro del Círculo.</p></div>
        <span className="tc-news__mark"><Newspaper size={34} /></span>
      </header>
      <div className="tc-news__section-label"><span><Sparkles size={15} /> DESTACADO</span><span>{featured.date}</span></div>
      <button type="button" className="tc-news-featured" onClick={() => { setSelected(featured); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className="tc-news-featured__image"><img src={featured.image} alt="" /><span>THE CIRCLE / NEWS</span></span>
        <span className="tc-news-featured__copy"><span className="tc-news-kicker">{featured.category}</span><strong>{featured.title}</strong><span>{featured.excerpt}</span><b>Leer noticia <ArrowRight size={16} /></b></span>
      </button>
      <div className="tc-news__list-heading"><div><span className="tc-eyebrow">DESDE NUESTRA COMUNIDAD</span><h2>Últimas novedades</h2></div><span>{newsItems.length} publicaciones</span></div>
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
      <p className="tc-news__note">Este es el canal de noticias y comunicados propios de THE CIRCLE. Las novedades se publican aquí cuando son confirmadas por el equipo.</p>
    </section>
  );
}
