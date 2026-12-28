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
  { id: 'conversacion', title: 'Conversación libre', description: 'Conversaciones abiertas sobre el ambiente liberal, las ganas de conocer gente y lo que nos interesa vivir.', prompt: '¿Qué tema te gustaría poner sobre la mesa?', icon: MessageCircle, image: '/assets/editorial/comunidad-encuentro.webp' },
  { id: 'preguntas', title: 'Preguntas sin tabú', description: 'Preguntas directas sobre nudismo, swinging, encuentros, fantasías y experiencias.', prompt: 'Pregunta con respeto; nadie está obligado a responder.', icon: Sparkles, image: '/assets/editorial/manifiesto-editorial.webp' },
  { id: 'deseo', title: 'Deseo y preferencias', description: 'Comparte lo que te atrae, lo que buscas y aquello que te gustaría explorar.', prompt: 'Comparte desde tu experiencia, sin asumir la de otras personas.', icon: Heart, image: '/assets/editorial/hedonismo-mesa.webp' },
  { id: 'exploracion', title: 'Exploración', description: 'Prácticas, ambientes y experiencias nuevas para explorar a tu ritmo.', prompt: 'La curiosidad no es una obligación.', icon: Compass, image: '/assets/subgroups/exploracion.webp' },
  { id: 'cultura', title: 'Cultura y conocimiento', description: 'Lecturas, referencias y conversaciones para ampliar perspectivas.', prompt: 'Una idea interesante puede abrir muchas conversaciones.', icon: BookOpen, image: '/assets/editorial/cultura-manos.webp' },
  { id: 'experiencias', title: 'Experiencias', description: 'Relatos y aprendizajes compartidos con cuidado de la privacidad.', prompt: 'No publiques información ni imágenes de terceros sin permiso.', icon: Users, image: '/assets/editorial/comunidad-movimiento.webp' },
  { id: 'fantasias', title: 'Fantasías', description: 'Imaginación y conversación; compartir una fantasía no implica querer realizarla.', prompt: 'Respeta el contexto y los límites de cada conversación.', icon: Flame, image: '/assets/editorial/cultura-seda.webp' },
  { id: 'fetichismos', title: 'Fetichismos', description: 'Intereses y prácticas desde la información, el respeto y el consentimiento.', prompt: 'Evita etiquetas, burlas o presiones.', icon: Eye, image: '/assets/subgroups/fetichismos.webp' },
  { id: 'bdsm', title: 'BDSM', description: 'Conocimiento, comunicación, acuerdos y prácticas responsables.', prompt: 'El consentimiento informado y los límites son indispensables.', icon: ShieldCheck, image: '/assets/editorial/fetichismos-editorial.webp' },
  { id: 'swinging', title: 'Swinging', description: 'Parejas, solteros y personas interesadas en intercambio, fiestas y encuentros swinger.', prompt: 'Cada relación define sus propios acuerdos.', icon: Users, image: '/assets/editorial/swingers-editorial.webp' },
  { id: 'nudismo', title: 'Nudismo', description: 'Desnudez, espacios naturistas, encuentros al natural y libertad corporal.', prompt: 'La comodidad y el consentimiento de cada persona van primero.', icon: Leaf, image: '/assets/subgroups/nudismo.webp' }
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
      <LivingSplash variant="partners" eyebrow="SWINGING · NUDISMO · FETICHES · FANTASÍAS" title="Encuentra lo que" highlight="te mueve." description="Explora intereses concretos, entra en conversaciones sobre lo que te gusta y descubre quiénes comparten tu curiosidad. Elige un tema y participa." />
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
            {recent.length > 0 ? <div className="tc-topic-card__latest" style={{background:"#171416",border:"1px solid rgba(177,138,73,.2)"}}><span style={{color:"#F2D39A"}}>CONVERSACIÓN RECIENTE</span><p style={{color:"#F3E8E8"}}>{recent[0].body || 'Publicación con imagen'}</p></div> : <div className="tc-topic-card__latest tc-topic-card__latest--empty" style={{background:"#171416",border:"1px solid rgba(177,138,73,.2)"}}><span style={{color:"#F2D39A"}}>PRIMERA CONVERSACIÓN</span><p style={{color:"#CDBDC1"}}>{topic.prompt}</p></div>}
            <button type="button" style={{color:"#FFB2BB",borderColor:"#62414C"}} onClick={() => onOpenTopic(topic.id)}>Ver conversaciones <ArrowRight size={16} /></button>
          </article>
        );
      })}</div> : <div className="tc-connections__empty"><h2>No encontramos ese tema</h2><p>Prueba con otra palabra.</p><button type="button" onClick={() => setSearch('')}>Ver todos los temas</button></div>}

      <footer className="tc-connections__note"><ShieldCheck size={18} /><p>Una conversación solo funciona cuando hay respeto. No publiques datos, imágenes ni experiencias identificables de otras personas sin su autorización.</p></footer>
    </section>
  );
}
