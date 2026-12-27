import { useMemo, useState } from 'react';
import { LivingSplash } from '../community/LivingSplash';
import { ArrowLeft, ArrowRight, Clock3, Search, Sparkles } from 'lucide-react';
import { editorialArticles, editorialCategories, type EditorialArticle, type EditorialCategory } from './editorialContent';

type Filter = 'Todas' | EditorialCategory;

export function EditorialPage() {
  const [filter, setFilter] = useState<Filter>('Todas');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<EditorialArticle | null>(null);

  const visible = useMemo(() => editorialArticles.filter(article => {
    const matchesCategory = filter === 'Todas' || article.category === filter;
    const term = search.trim().toLocaleLowerCase('es');
    const matchesSearch = !term || [article.title, article.excerpt, article.category, ...article.sections.map(section => section.heading)].join(' ').toLocaleLowerCase('es').includes(term);
    return matchesCategory && matchesSearch;
  }), [filter, search]);

  const featured = editorialArticles.find(article => article.featured) || editorialArticles[0];

  if (selected) {
    return (
      <section className="tc-editorial tc-editorial--reading">
        <button type="button" className="tc-editorial-back" onClick={() => setSelected(null)}><ArrowLeft size={17} /> Volver a Editorial</button>
        <article className="tc-article">
          <div className="tc-article__eyebrow"><span>{selected.category}</span><span>{selected.dateLabel}</span></div>
          <div className="tc-article__hero"><img src={selected.image} alt="" /></div>
          <h1>{selected.title}</h1>
          <p className="tc-article__dek">{selected.excerpt}</p>
          <div className="tc-article__byline"><span>{selected.author}</span><span><Clock3 size={14} /> {selected.readMinutes} min de lectura</span></div>
          <div className="tc-article__rule" />
          <p className="tc-article__intro">{selected.introduction}</p>
          {selected.sections.map((section, index) => (
            <section className="tc-article__section" key={section.heading}>
              <span className="tc-article__number">0{index + 1}</span>
              <div><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
              </div>
            </section>
          ))}
          <div className="tc-article__closing"><Sparkles size={18} /><p>{selected.closing}</p></div>
          <div className="tc-article__end"><span>THE CIRCLE</span><span>Historias, fantasías, planes y gente sin caretas.</span></div>
        </article>
        <div className="tc-editorial-related"><div><span className="tc-eyebrow">SIGUE MIRANDO</span><h2>Más historias</h2></div>
          <div className="tc-editorial-related__grid">{editorialArticles.filter(article => article.id !== selected.id).slice(0, 2).map(article => <button type="button" key={article.id} onClick={() => { setSelected(article); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span>{article.category} · {article.readMinutes} min</span><strong>{article.title}</strong><ArrowRight size={17} /></button>)}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="tc-editorial">
      <LivingSplash variant="editorial" eyebrow="THE CIRCLE · SEXO, FIESTAS Y ENCUENTROS" title="Historias que" highlight="prenden." description="Planes, fantasías, nudismo, fetiches y encuentros. Historias para inspirarte, decir qué buscas y encontrar gente con las mismas ganas." />

      <div className="tc-editorial__featured">
        <div className="tc-editorial__featured-copy"><span className="tc-editorial-kicker">PARA ENTRAR EN CALOR · {featured.category.toUpperCase()}</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><div className="tc-editorial__meta"><span>{featured.author}</span><span><Clock3 size={14} /> {featured.readMinutes} min</span></div><button type="button" onClick={() => setSelected(featured)}>Leer historia <ArrowRight size={17} /></button></div>
        <div className="tc-editorial__featured-art"><img src={featured.image} alt="" /><span>01</span><small>FANTASÍAS · ENCUENTROS · DESNUDEZ</small></div>
      </div>

      <div className="tc-editorial__library">
        <div className="tc-editorial__library-heading"><div><span className="tc-eyebrow">HISTORIAS DEL CÍRCULO</span><h2>Planes, fantasías y experiencias</h2></div><span>{visible.length} {visible.length === 1 ? 'historia' : 'historias'}</span></div>
        <div className="tc-editorial__tools"><div className="tc-editorial__filters" aria-label="Filtrar artículos">{editorialCategories.map(category => <button type="button" key={category} className={filter === category ? 'is-active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div><label className="tc-editorial__search"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="¿Qué andas buscando?" aria-label="Buscar historias" /></label></div>
        {visible.length ? <div className="tc-editorial__grid">{visible.map((article, index) => <article className="tc-editorial-card" key={article.id}><div className="tc-editorial-card__art"><img src={article.image} alt="" loading="lazy" /><span>{String(index + 1).padStart(2, '0')}</span><small>{article.category.toUpperCase()}</small></div><div className="tc-editorial-card__body"><div className="tc-editorial-card__meta"><span>{article.category}</span><span><Clock3 size={13} /> {article.readMinutes} min</span></div><h3>{article.title}</h3><p>{article.excerpt}</p><button type="button" onClick={() => { setSelected(article); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Leer historia <ArrowRight size={16} /></button></div></article>)}</div> : <div className="tc-editorial__empty"><Search size={22} /><h3>No encontramos esa historia</h3><p>Prueba otra palabra o mira las demás historias.</p><button type="button" onClick={() => { setFilter('Todas'); setSearch(''); }}>Ver todas las historias</button></div>}
      </div>
      <footer className="tc-editorial__footer"><div><span>THE CIRCLE / EDITORIAL</span><p>Una buena conversación puede terminar en un gran encuentro.</p></div><a className="tc-editorial__reference" href="https://www.pornpics.com/es/swingers/" target="_blank" rel="noopener noreferrer">Abrir referencia visual externa · +18 <ArrowRight size={16} /></a></footer>
    </section>
  );
}
