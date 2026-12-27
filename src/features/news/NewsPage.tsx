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
    title: 'THE CIRCLE ya está abierto: ven a conocer gente',
    excerpt: 'Abrimos un punto de encuentro para adultos que buscan sexo, fiestas, nudismo, fantasías y gente con ganas de compartir.',
    image: '/assets/editorial/hero-santiago.webp', featured: true,
    body: [
      'THE CIRCLE es una comunidad adulta en Santiago para conocer solteros y parejas, publicar lo que buscas, compartir fotos propias, hablar sin caretas y proponer encuentros.',
      'Aquí puedes buscar un amigo con derecho, proponer un trío, hablar de fantasías, organizar una fiesta u ofrecer un panorama nudista. Cada quien decide qué quiere y con quién.',
      'La libertad es parte de la experiencia: nada de acoso, presión ni difusión de imágenes ajenas. Las ganas y los acuerdos tienen que ser mutuos.'
    ]
  },
  {
    id: 'convivencia',
    category: 'Comunidad', date: 'Diciembre 2026',
    title: 'Las ganas son mutuas o no son',
    excerpt: 'Aquí se viene a pasarlo bien: el respeto, la privacidad y los acuerdos hacen posible que todos disfruten.',
    image: '/assets/editorial/convivencia-respeto.webp',
    body: [
      'Una comunidad abierta necesita confianza. Puedes coquetear, proponer y hablar claro; no puedes acosar, insistir ni tratar la desnudez como una invitación automática.',
      'No se permiten la exposición de datos privados, la difusión de imágenes ajenas sin autorización, el acoso ni el contenido sexual no solicitado.',
      'Si una interacción cruza un límite, utiliza las herramientas de denuncia disponibles. Cuidar el espacio es una tarea colectiva.'
    ]
  },
  {
    id: 'privacidad',
    category: 'Seguridad', date: 'Diciembre 2026',
    title: 'Tus fotos, tus reglas',
    excerpt: 'Muestra lo que quieras de ti. Las fotos y datos de otras personas no se comparten sin permiso.',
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
    title: '¿Qué plan te gustaría armar?',
    excerpt: 'Cuéntanos si buscas tríos, fiestas, nudismo, intercambio, amigos con derecho o nuevos encuentros.',
    image: '/assets/editorial/comunidad-movimiento.webp',
    body: [
      'THE CIRCLE se mueve con sus miembros. Publica tu búsqueda, propone una junta o comparte una idea para que otras personas se sumen.',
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
        <div><span className="tc-eyebrow">LO QUE SE MUEVE EN EL CÍRCULO</span><h1>THE CIRCLE <em>NEWS</em></h1><p>Novedades, fiestas, propuestas y encuentros de nuestra comunidad.</p></div>
        <span className="tc-news__mark"><Newspaper size={34} /></span>
      </header>
      <div className="tc-news__section-label"><span><Sparkles size={15} /> DESTACADO</span><span>{featured.date}</span></div>
      <button type="button" className="tc-news-featured" onClick={() => { setSelected(featured); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className="tc-news-featured__image"><img src={featured.image} alt="" /><span>THE CIRCLE / NEWS</span></span>
        <span className="tc-news-featured__copy"><span className="tc-news-kicker">{featured.category}</span><strong>{featured.title}</strong><span>{featured.excerpt}</span><b>Leer noticia <ArrowRight size={16} /></b></span>
      </button>
      <div className="tc-news__list-heading"><div><span className="tc-eyebrow">DESDE NUESTRA COMUNIDAD</span><h2>Lo último del Círculo</h2></div><span>{newsItems.length} publicaciones</span></div>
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
      <p className="tc-news__note">Aquí publicamos novedades y comunicados confirmados por THE CIRCLE. Los encuentros solo se anuncian cuando están organizados.</p>
    </section>
  );
}
