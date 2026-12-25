import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Flame, Heart, Leaf, MessageCircle, ShieldCheck, Sparkles, Users, Eye, type LucideIcon } from 'lucide-react';
import type { Post } from '../../app/types';

type Topic = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: LucideIcon;
};

const topics: Topic[] = [
  { id: 'conversacion', title: 'Conversación libre', description: 'Ideas, preguntas y experiencias cotidianas para conocernos sin etiquetas.', prompt: '¿Qué tema te gustaría poner sobre la mesa?', icon: MessageCircle },
  { id: 'preguntas', title: 'Preguntas sin tabú', description: 'Un lugar para preguntar con curiosidad y responder sin juzgar.', prompt: 'Pregunta con respeto; nadie está obligado a responder.', icon: Sparkles },
  { id: 'deseo', title: 'Deseo y preferencias', description: 'Hablar de lo que nos atrae, nos interesa y nos hace sentir bien.', prompt: 'Comparte desde tu experiencia, sin asumir la de otras personas.', icon: Heart },
  { id: 'exploracion', title: 'Exploración', description: 'Ideas nuevas, curiosidad y experiencias que cada persona decide cómo vivir.', prompt: 'La curiosidad no es una obligación.', icon: Compass },
  { id: 'cultura', title: 'Cultura y conocimiento', description: 'Lecturas, referencias y conversaciones para ampliar perspectivas.', prompt: 'Una idea interesante puede abrir muchas conversaciones.', icon: BookOpen },
  { id: 'experiencias', title: 'Experiencias', description: 'Relatos y aprendizajes compartidos con cuidado de la privacidad.', prompt: 'No publiques información ni imágenes de terceros sin permiso.', icon: Users },
  { id: 'fantasias', title: 'Fantasías', description: 'Imaginación y conversación; compartir una fantasía no implica querer realizarla.', prompt: 'Respeta el contexto y los límites de cada conversación.', icon: Flame },
  { id: 'fetichismos', title: 'Fetichismos', description: 'Intereses y prácticas desde la información, el respeto y el consentimiento.', prompt: 'Evita etiquetas, burlas o presiones.', icon: Eye },
  { id: 'bdsm', title: 'BDSM', description: 'Conocimiento, comunicación, acuerdos y prácticas responsables.', prompt: 'El consentimiento informado y los límites son indispensables.', icon: ShieldCheck },
  { id: 'swinging', title: 'Swinging', description: 'Perspectivas y conversaciones sobre acuerdos, vínculos y experiencias compartidas.', prompt: 'Cada relación define sus propios acuerdos.', icon: Users },
  { id: 'nudismo', title: 'Nudismo', description: 'Naturaleza, cuerpo y libertad desde el respeto y la convivencia.', prompt: 'La comodidad y el consentimiento de cada persona van primero.', icon: Leaf }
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
      <header className="tc-connections__header">
        <span className="tc-eyebrow">THE CIRCLE · CONVERSACIONES</span>
        <h1>Encuentra tu<br /><em>punto de conexión.</em></h1>
        <p>Explora temas, descubre conversaciones y participa a tu ritmo. Son espacios temáticos dentro de la comunidad, no grupos privados ni salas de chat independientes.</p>
        <label className="tc-connections__search"><Compass size={17} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar un tema…" aria-label="Buscar temas" /></label>
      </header>

      <div className="tc-connections__summary"><div><strong>{topics.length}</strong><span>temas para explorar</span></div><div><strong>{posts.length}</strong><span>publicaciones disponibles</span></div></div>

      {visible.length ? <div className="tc-connections__grid">{visible.map(topic => {
        const Icon = topic.icon;
        const recent = latestByTopic.get(topic.id) || [];
        return (
          <article className="tc-topic-card" key={topic.id}>
            <div className="tc-topic-card__top"><span className="tc-topic-card__icon"><Icon size={20} /></span><span className="tc-topic-card__count">{recent.length} {recent.length === 1 ? 'publicación' : 'publicaciones'}</span></div>
            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
            {recent.length > 0 ? <div className="tc-topic-card__latest"><span>CONVERSACIÓN RECIENTE</span><p>{recent[0].body || 'Publicación con imagen'}</p></div> : <div className="tc-topic-card__latest tc-topic-card__latest--empty"><span>PRIMERA CONVERSACIÓN</span><p>{topic.prompt}</p></div>}
            <button type="button" onClick={() => onOpenTopic(topic.id)}>Ver conversaciones <ArrowRight size={16} /></button>
          </article>
        );
      })}</div> : <div className="tc-connections__empty"><h2>No encontramos ese tema</h2><p>Prueba con otra palabra.</p><button type="button" onClick={() => setSearch('')}>Ver todos los temas</button></div>}

      <footer className="tc-connections__note"><ShieldCheck size={18} /><p>Una conversación solo funciona cuando hay respeto. No publiques datos, imágenes ni experiencias identificables de otras personas sin su autorización.</p></footer>
    </section>
  );
}
