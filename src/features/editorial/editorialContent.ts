export type EditorialCategory = 'Encuentros' | 'Fantasías' | 'Fetiches' | 'Comunidad';

export type EditorialArticle = {
  id: string;
  image: string;
  category: EditorialCategory;
  title: string;
  excerpt: string;
  author: string;
  dateLabel: string;
  readMinutes: number;
  featured?: boolean;
  introduction: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  closing: string;
};

export const editorialCategories = ['Todas', 'Encuentros', 'Fantasías', 'Fetiches', 'Comunidad'] as const;

export const editorialArticles: EditorialArticle[] = [
  {
    id: 'armar-una-fiesta',
    image: '/assets/editorial/comunidad-encuentro.webp',
    category: 'Encuentros',
    title: '¿Y si armamos una fiesta como corresponde?',
    excerpt: 'Una casa, gente adulta, cuerpos libres, música y ganas de conocerse. Las mejores ideas empiezan cuando alguien se atreve a proponer el plan.',
    author: 'THE CIRCLE',
    dateLabel: 'Planes y encuentros',
    readMinutes: 3,
    featured: true,
    introduction: 'No todo tiene que quedarse en un comentario o un mensaje privado. Si te gustaría una fiesta nudista, una junta de parejas, un trío o una noche para conocer gente, dilo. Quizás hay más personas esperando que alguien dé el primer paso.',
    sections: [
      { heading: 'Di qué tipo de plan tienes en mente', paragraphs: ['¿Una fiesta con nudismo? ¿Una junta de parejas? ¿Un encuentro para solteros? ¿Una noche de juegos y coqueteo? Mientras más claro sea el plan, más fácil será encontrar personas que quieran lo mismo.'] },
      { heading: 'Busca gente que esté en la misma', paragraphs: ['No des por hecho que todo el mundo busca lo mismo. Hay quienes quieren mirar, quienes quieren bailar desnudos, quienes buscan un amigo con derecho y quienes están abiertos a un encuentro sexual. La gracia está en encontrar afinidades reales.'] },
      { heading: 'Que las ganas sean mutuas', paragraphs: ['Una invitación no es una obligación. Cada persona decide si se suma, qué quiere hacer y cuándo prefiere parar. Una buena fiesta se disfruta cuando nadie tiene que fingir ni aceptar algo que no quiere.'], bullets: ['Cuenta el tipo de encuentro y el ambiente que imaginas.', 'Aclara si es para solteros, parejas o ambos.', 'No publiques datos privados ni fotos de otras personas.', 'Confirma los acuerdos antes de juntarse.'] }
    ],
    closing: 'Si tienes el plan, lánzalo. Puede que alguien más esté esperando exactamente lo mismo.'
  },
  {
    id: 'lo-que-te-calienta',
    image: '/assets/editorial/fetichismos-editorial.webp',
    category: 'Fantasías',
    title: 'Dilo sin tanta vuelta: ¿qué te calienta?',
    excerpt: 'Un trío, una orgía, mirar, dejarse mirar, jugar en pareja o conocer a alguien para culear. Hablar claro ayuda a encontrar gente compatible.',
    author: 'THE CIRCLE',
    dateLabel: 'Fantasías sin caretas',
    readMinutes: 3,
    introduction: 'No hace falta disfrazar las ganas con palabras elegantes. Puedes decir qué te prende, qué te gustaría probar y qué buscas en otras personas. La honestidad evita malos entendidos y acerca a quienes comparten intereses.',
    sections: [
      { heading: 'Ponle palabras a tus ganas', paragraphs: ['Quizás buscas coger, culear, garchar, un amigo con derecho, una pareja para intercambio o simplemente conocer a alguien que te atraiga. No existe una única forma de participar.'] },
      { heading: 'No confundas fantasía con compromiso', paragraphs: ['Contar una fantasía no significa que tengas que realizarla. Puedes hablar, coquetear, preguntar y decidir después si realmente quieres llevarla a un encuentro.'] },
      { heading: 'Encuentra afinidades', paragraphs: ['Usa tu perfil y tus publicaciones para contar lo que buscas. Evita asumir que otra persona está disponible por una foto, por su desnudez o por el tono de una conversación.'], bullets: ['Sé directo sin ser invasivo.', 'Pregunta antes de enviar mensajes o imágenes sexuales.', 'Acepta un no o la falta de interés.', 'No compartas conversaciones ni fotos ajenas.'] }
    ],
    closing: 'Las ganas se disfrutan más cuando se pueden decir de frente y son compartidas.'
  },
  {
    id: 'nudismo-sin-vergüenza',
    image: '/assets/editorial/nudismo-editorial.webp',
    category: 'Comunidad',
    title: 'Desnudarse también puede ser un plan para compartir',
    excerpt: 'El nudismo puede ser una forma de estar, conocer gente y disfrutar del cuerpo sin convertir cada momento en una obligación sexual.',
    author: 'THE CIRCLE',
    dateLabel: 'Nudismo y comunidad',
    readMinutes: 3,
    introduction: 'Hay personas a las que les gusta estar desnudas, mirar otros cuerpos y compartir espacios sin ropa. Para algunas es un panorama social; para otras, una puerta a experiencias eróticas. Cada quien define qué significa para sí.',
    sections: [
      { heading: 'Un espacio para cuerpos reales', paragraphs: ['No hay un único cuerpo que mostrar ni una forma correcta de vivir el nudismo. La comunidad reúne cuerpos, edades adultas, gustos y experiencias distintas.'] },
      { heading: 'Desnudez no significa disponibilidad', paragraphs: ['Que alguien esté desnudo no significa que quiera tener sexo, recibir propuestas o ser fotografiado. Mira, conversa y pregunta; no supongas.'] },
      { heading: 'Propón un encuentro nudista', paragraphs: ['Si conoces un lugar o quieres organizar una junta, publica la idea y explica el ambiente que imaginas. La participación y cualquier contacto físico deben ser voluntarios.'] }
    ],
    closing: 'La desnudez puede reunirnos. El respeto permite que cada persona la disfrute a su manera.'
  },
  {
    id: 'amigos-con-derecho',
    image: '/assets/editorial/swingers-editorial.webp',
    category: 'Encuentros',
    title: '¿Pololo, amante o amigo con derecho?',
    excerpt: 'No todo el mundo busca pareja. Hay quienes quieren química, sexo sin compromiso, una amistad con beneficios o conocer a otra pareja.',
    author: 'THE CIRCLE',
    dateLabel: 'Vínculos y acuerdos',
    readMinutes: 3,
    introduction: 'En THE CIRCLE puedes decir qué tipo de vínculo te interesa. Lo importante es no vender una promesa que no quieres cumplir y conversar con honestidad sobre las expectativas.',
    sections: [
      { heading: 'No todos buscan pololear', paragraphs: ['Algunas personas quieren una pareja estable; otras prefieren un amante, un amigo con derecho, encuentros ocasionales o experiencias compartidas con su pareja. Ninguna búsqueda tiene que disfrazarse de otra.'] },
      { heading: 'Habla claro desde el principio', paragraphs: ['Decir qué quieres evita confusiones. También permite que la otra persona decida si le interesa el mismo tipo de vínculo.'] },
      { heading: 'Los acuerdos se conversan', paragraphs: ['Si hay pareja, intercambio o una relación abierta, todas las personas involucradas deben conocer y aceptar el acuerdo. La transparencia evita convertir el encuentro en un problema para alguien.'] }
    ],
    closing: 'Busca lo que quieres, dilo con claridad y deja que la otra persona elija.'
  }
];
