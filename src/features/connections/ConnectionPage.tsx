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
  imageCredit: string;
  imageSource: string;
};

const topics: Topic[] = [
  { id: 'conversacion', title: 'Conversación libre', description: 'Conversaciones abiertas sobre el ambiente liberal, las ganas de conocer gente y lo que nos interesa vivir.', prompt: '¿Qué tema te gustaría poner sobre la mesa?', icon: MessageCircle, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/At_the_nudist_beach.jpg', imageCredit: 'Cataloni · CC BY-SA 3.0', imageSource: 'https://commons.wikimedia.org/wiki/File:At_the_nudist_beach.jpg' },
  { id: 'preguntas', title: 'Preguntas sin tabú', description: 'Preguntas directas sobre nudismo, swinging, encuentros, fantasías y experiencias.', prompt: 'Pregunta con respeto; nadie está obligado a responder.', icon: Sparkles, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nudist_couple_on_trail.jpg', imageCredit: 'Dudenopants · CC BY-SA 4.0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nudist_couple_on_trail.jpg' },
  { id: 'deseo', title: 'Deseo y preferencias', description: 'Comparte lo que te atrae, lo que buscas y aquello que te gustaría explorar.', prompt: 'Comparte desde tu experiencia, sin asumir la de otras personas.', icon: Heart, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Artistic_Explicit_Nude_Photography_%2854743523718%29.jpg', imageCredit: 'Emily M · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Artistic_Explicit_Nude_Photography_(54743523718).jpg' },
  { id: 'exploracion', title: 'Exploración', description: 'Prácticas, ambientes y experiencias nuevas para explorar a tu ritmo.', prompt: 'La curiosidad no es una obligación.', icon: Compass, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nudist_sunshine.jpg', imageCredit: 'Guilots · CC BY-SA 4.0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nudist_sunshine.jpg' },
  { id: 'cultura', title: 'Cultura y conocimiento', description: 'Lecturas, referencias y conversaciones para ampliar perspectivas.', prompt: 'Una idea interesante puede abrir muchas conversaciones.', icon: BookOpen, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nacktes_Paar_am_Ufer.jpg', imageCredit: 'Wanderfalken · CC BY-SA 4.0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nacktes_Paar_am_Ufer.jpg' },
  { id: 'experiencias', title: 'Experiencias', description: 'Relatos y aprendizajes compartidos con cuidado de la privacidad.', prompt: 'No publiques información ni imágenes de terceros sin permiso.', icon: Users, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nude_on_beach.jpg', imageCredit: 'Tom & Katrien · CC BY-SA 2.0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nude_on_beach.jpg' },
  { id: 'fantasias', title: 'Fantasías', description: 'Imaginación y conversación; compartir una fantasía no implica querer realizarla.', prompt: 'Respeta el contexto y los límites de cada conversación.', icon: Flame, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Artistic_Explicit_Nude_Photography_%2854743304771%29.jpg', imageCredit: 'Emily M · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Artistic_Explicit_Nude_Photography_(54743304771).jpg' },
  { id: 'fetichismos', title: 'Fetichismos', description: 'Intereses y prácticas desde la información, el respeto y el consentimiento.', prompt: 'Evita etiquetas, burlas o presiones.', icon: Eye, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nude_Woman_Under_Parasol_Naturist_Beach.jpg', imageCredit: 'Nudityis · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nude_Woman_Under_Parasol_Naturist_Beach.jpg' },
  { id: 'bdsm', title: 'BDSM', description: 'Conocimiento, comunicación, acuerdos y prácticas responsables.', prompt: 'El consentimiento informado y los límites son indispensables.', icon: ShieldCheck, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Artistic_Explicit_Nude_Photography_%2854743524348%29.jpg', imageCredit: 'Emily M · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Artistic_Explicit_Nude_Photography_(54743524348).jpg' },
  { id: 'swinging', title: 'Swinging', description: 'Parejas, solteros y personas interesadas en intercambio, fiestas y encuentros swinger.', prompt: 'Cada relación define sus propios acuerdos.', icon: Users, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nude_Woman_Naturist_Beach.jpg', imageCredit: 'Nudityis · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nude_Woman_Naturist_Beach.jpg' },
  { id: 'nudismo', title: 'Nudismo', description: 'Desnudez, espacios naturistas, encuentros al natural y libertad corporal.', prompt: 'La comodidad y el consentimiento de cada persona van primero.', icon: Leaf, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nude_Woman_Standing_Beach.jpg', imageCredit: 'Nudityis · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:Nude_Woman_Standing_Beach.jpg' }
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
            <div className="tc-topic-card__visual"><img className="tc-topic-card__image" src={topic.image} alt="" loading="lazy" /><a className="tc-topic-card__credit" href={topic.imageSource} target="_blank" rel="noreferrer">{topic.imageCredit}</a></div>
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
