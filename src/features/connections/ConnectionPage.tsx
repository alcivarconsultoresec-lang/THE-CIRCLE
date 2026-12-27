import { useMemo, useState } from 'react';
import { LivingSplash } from '../community/LivingSplash';
import { ArrowRight, BookOpen, Compass, Flame, Heart, Leaf, MessageCircle, ShieldCheck, Sparkles, Users, Eye, type LucideIcon } from 'lucide-react';
import type { Post } from '../../app/types';

type Topic = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: LucideIcon;
  image: string;
};

const topics: Topic[] = [
  { id: 'conversacion', title: 'Hablar sin filtro', description: 'Cuenta qué te gusta, qué te calienta y qué tipo de encuentro tienes en mente.', prompt: '¿Qué andas buscando hoy?', icon: MessageCircle, image: '/assets/editorial/comunidad-encuentro.webp' },
  { id: 'preguntas', title: '¿Quién se suma?', description: 'Dudas, propuestas y búsquedas directas. Pregunta claro y responde si te interesa.', prompt: 'Si te tinca, responde. Si no, sigue de largo.', icon: Sparkles, image: '/assets/editorial/manifiesto-editorial.webp' },
  { id: 'deseo', title: 'Gustos y ganas', description: 'Cuenta qué te gusta, qué te prende y qué te gustaría hacer con alguien.', prompt: 'Comparte desde tu experiencia, sin asumir la de otras personas.', icon: Heart, image: '/assets/editorial/hedonismo-mesa.webp' },
  { id: 'exploracion', title: 'Encuentros y planes', description: 'Tríos, fiestas, nudismo, intercambio de parejas y planes que pueden pasar de la pantalla a la vida real.', prompt: 'Publica tu plan y encuentra gente que quiera sumarse.', icon: Compass, image: '/assets/subgroups/exploracion.webp' },
  { id: 'cultura', title: 'Panoramas y datos', description: 'Datos de fiestas, lugares, panoramas adultos y datos que vale la pena compartir.', prompt: 'Una idea interesante puede abrir muchas conversaciones.', icon: BookOpen, image: '/assets/editorial/cultura-manos.webp' },
  { id: 'experiencias', title: 'Historias y encuentros', description: 'Cuenta cómo te fue, comparte una anécdota o recomienda un panorama adulto.', prompt: 'Comparte solo historias e imágenes propias o autorizadas.', icon: Users, image: '/assets/editorial/comunidad-movimiento.webp' },
  { id: 'fantasias', title: 'Fantasías y morbo y morbo', description: 'Habla de eso que te prende: roles, juegos, tríos, orgías y deseos sin filtro.', prompt: 'Una fantasía se comparte; un encuentro se acuerda entre quienes quieren.', icon: Flame, image: '/assets/editorial/cultura-seda.webp' },
  { id: 'fetichismos', title: 'Fetiches y gustos', description: 'Cuero, pies, lencería, exhibicionismo y otros gustos: encuentra gente que comparta los tuyos.', prompt: 'Sin burlas ni presión: cada quien tiene sus gustos.', icon: Eye, image: '/assets/subgroups/fetichismos.webp' },
  { id: 'bdsm', title: 'BDSM y juegos y juegos', description: 'BDSM y juegos, dominación, sumisión y juegos de poder entre adultos que saben lo que quieren.', prompt: 'Hablen de límites y acuerdos antes de jugar.', icon: ShieldCheck, image: '/assets/editorial/fetichismos-editorial.webp' },
  { id: 'swinging', title: 'Intercambio de parejas', description: 'Parejas abiertas al intercambio y personas interesadas en conocerlas.', prompt: 'Cada pareja pone sus reglas; nadie las decide por ustedes.', icon: Users, image: '/assets/editorial/swingers-editorial.webp' },
  { id: 'nudismo', title: 'Nudismo', description: 'Desnudismo, playas, juntas y espacios donde estar sin ropa sea parte del plan.', prompt: 'La comodidad y el consentimiento de cada persona van primero.', icon: Leaf, image: '/assets/subgroups/nudismo.webp' }
];

type Props = { posts: Post[]; onOpenTopic: (category: string) => void };

export function ConnectionPage({ posts, onOpenTopic }: Props) {
  const [search, setSearch] = useState('');
  const visible = useMemo(() => topics.filter(topic =>
    (topic.title + ' ' + topic.description).toLocaleLowerCase('es').includes(search.trim().toLocaleLowerCase('es'))
  ), [search]);

  const latestByTopic = useMemo(() => {
    const grouped = new Map<string, Post[]>();
    for (const post of posts) {
      const current = grouped.get(post.category) || [];
      current.push(post);
      grouped.set(post.category, current);
    }
    return grouped;
  }, [posts]);

  return (
    <section className="tc-connections">
      <LivingSplash variant="partners" eyebrow="THE CIRCLE · LO QUE BUSCAS" title="Encuentra tu" highlight="próximo plan." description="Fiestas, tríos, orgías, nudismo, fetiches, intercambio y encuentros. Entra al tema que te caliente y encuentra gente con las mismas ganas." />
      <header className="tc-connections__header">
        <label className="tc-connections__search"><Compass size={17} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar un tema…" aria-label="Buscar temas" /></label>
      </header>

      <div className="tc-connections__summary" style={{color:'#F3E8E8'}}><div style={{background:'#2B2027',borderColor:'#62414C',color:'#F3E8E8'}}><strong style={{color:'#F7EFF0'}}>{topics.length}</strong><span style={{color:'#D8C9CD'}}>temas para explorar</span></div><div style={{background:'#2B2027',borderColor:'#62414C',color:'#F3E8E8'}}><strong style={{color:'#F7EFF0'}}>{posts.length}</strong><span style={{color:'#D8C9CD'}}>publicaciones disponibles</span></div></div>

      {visible.length ? <div className="tc-connections__grid">{visible.map(topic => {
        const Icon = topic.icon;
        const recent = latestByTopic.get(topic.id) || [];
        return (
          <article className="tc-topic-card" key={topic.id} style={{background:'linear-gradient(155deg,#30212A 0%,#24171D 72%,#1D171B 100%)',borderColor:"#62414C",color:"#F3E8E8",boxShadow:"0 12px 34px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.035)"}}>
            <div className="tc-topic-card__top"><span className="tc-topic-card__icon" style={{background:"#41212B",color:"#F2D39A"}}><Icon size={20} /></span><span className="tc-topic-card__count" style={{color:"#D8C9CD"}}>{recent.length} {recent.length === 1 ? 'publicación' : 'publicaciones'}</span></div>
            <img className="tc-topic-card__image" src={topic.image} alt="" loading="lazy" />
            <h2 style={{color:"#F7EFF0"}}>{topic.title}</h2>
            <p style={{color:"#D8C9CD"}}>{topic.description}</p>
            {recent.length > 0 ? <div className="tc-topic-card__latest" style={{background:"#171416",border:"1px solid rgba(177,138,73,.2)"}}><span style={{color:"#F2D39A"}}>ÚLTIMO MOVIMIENTO</span><p style={{color:"#F3E8E8"}}>{recent[0].body || 'Publicación con imagen'}</p></div> : <div className="tc-topic-card__latest tc-topic-card__latest--empty" style={{background:"#171416",border:"1px solid rgba(177,138,73,.2)"}}><span style={{color:"#F2D39A"}}>PRIMERA PROPUESTA</span><p style={{color:"#CDBDC1"}}>{topic.prompt}</p></div>}
            <button type="button" style={{color:"#FFB2BB",borderColor:"#62414C"}} onClick={() => onOpenTopic(topic.id)}>Ver conversaciones <ArrowRight size={16} /></button>
          </article>
        );
      })}</div> : <div className="tc-connections__empty"><h2>No encontramos ese tema</h2><p>Prueba con otra palabra.</p><button type="button" onClick={() => setSearch('')}>Ver todos los temas</button></div>}

      <footer className="tc-connections__note"><ShieldCheck size={18} /><p>La libertad es de todos: nada de acoso, difusión de fotos ajenas ni presión. Publica contenido propio y respeta los acuerdos.</p></footer>
    </section>
  );
}
