import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { editorialArticles, type EditorialArticle } from './editorialContent';
import './editorialPage.css';

export function EditorialPage() {
  const [selected, setSelected] = useState<EditorialArticle | null>(null);
  const [filter, setFilter] = useState('Todo');
  const categories = ['Todo', 'Relatos', 'Exploración', 'Swinging', 'Fetichismos', 'Voyeurismo', 'Nudismo'];
  const visible = editorialArticles.filter(article => filter === 'Todo' || article.category === filter);
  const featured = editorialArticles.find(article => article.featured) || editorialArticles[0];

  if (selected) return (
    <section className="tc-live-editorial tc-live-editorial--reading">
      <button type="button" className="tc-live-back" onClick={() => setSelected(null)}><ArrowLeft size={17}/> Volver a la noche</button>
      <article className="tc-live-story">
        <div className="tc-live-story__cover"><img src={selected.image} alt="" /><span>{selected.category}</span><a className="tc-live-photo-credit" href="https://www.pexels.com/" target="_blank" rel="noreferrer">Fotografía de banco · Pexels</a></div>
        <div className="tc-live-story__body">
          <span className="tc-live-kicker">THE CIRCLE / RELATOS Y EXPLORACIÓN</span>
          <h1>{selected.title}</h1>
          <p className="tc-live-story__lead">{selected.excerpt}</p>
          <div className="tc-live-byline">{selected.author} <i/> {selected.readMinutes} min</div>
          <p className="tc-live-story__intro">{selected.introduction}</p>
          {selected.sections.map((section, index) => <section className="tc-live-story__section" key={section.heading}>
            <span>0{index + 1}</span><div><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
          </section>)}
          <p className="tc-live-story__closing">{selected.closing}</p>
        </div>
      </article>
      <div className="tc-live-next"><span>LA CONVERSACIÓN SIGUE</span><div>{editorialArticles.filter(article => article.id !== selected.id).slice(0,2).map(article => <button type="button" key={article.id} onClick={() => {setSelected(article);window.scrollTo({top:0,behavior:'smooth'});}}><img src={article.image} alt=""/><strong>{article.title}</strong><ArrowUpRight size={17}/></button>)}</div></div>
    </section>
  );

  return (
    <section className="tc-live-editorial">
      <button type="button" className="tc-live-feature" onClick={() => setSelected(featured)}>
        <img src={featured.image} alt=""/>
        <span className="tc-live-feature__veil"/>
        <span className="tc-live-feature__copy">
          <small>THE CIRCLE · SANTIAGO · +18 / {featured.category.toUpperCase()}</small>
          <strong>Sexo, morbo y ganas de conocer gente sin caretas.</strong>
          <em>Fiestas liberales, orgías, tríos, swinging, nudismo, fetiches y encuentros. Si eso te trajo hasta aquí, estás en tu sitio.</em>
          <b>Entra. Mira lo que se mueve. Conoce a quienes buscan lo mismo <ArrowUpRight size={18}/></b>
        </span>
      </button>

      <div className="tc-live-stream-head">
        <div><span className="tc-live-kicker">RELATOS · MIRADAS · EXPERIENCIAS</span><h2>Deseo, cuerpo y libertad. <em>Historias para explorar.</em></h2></div>
        <span className="tc-live-stream-head__note">RELATOS · CULTURA SEXUAL · EXPLORACIÓN</span>
      </div>
      <nav className="tc-live-categories" aria-label="Temas">{categories.map(category => <button type="button" key={category} className={filter===category?'is-active':''} onClick={() => setFilter(category)}>{category}</button>)}</nav>
      <div className="tc-live-grid">
        {visible.filter(article => filter === 'Todo' ? article.id !== featured.id : true).map((article,index) => <article className="tc-live-card" key={article.id}>
          <button type="button" className="tc-live-card__image" onClick={() => setSelected(article)}><img src={article.image} alt="" loading="lazy"/><span>{String(index+1).padStart(2,'0')}</span><b>{article.category}</b></button>
          <div className="tc-live-card__body"><span>{article.dateLabel}</span><h3>{article.title}</h3><p>{article.excerpt}</p><button type="button" onClick={() => {setSelected(article);window.scrollTo({top:0,behavior:'smooth'});}}>Quiero leerlo <ArrowUpRight size={16}/></button></div>
        </article>)}
      </div>
      <footer className="tc-live-footer"><span>THE CIRCLE / AFTER DARK</span><span>Historias y lecturas para explorar el deseo, el cuerpo y las relaciones.</span></footer>
    </section>
  );
}
