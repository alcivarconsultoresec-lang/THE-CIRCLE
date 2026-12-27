export type EditorialCategory = 'Relatos' | 'Fantasías' | 'Swinging' | 'Deseo';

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

export const editorialCategories = ['Todas', 'Relatos', 'Fantasías', 'Swinging', 'Deseo'] as const;

export const editorialArticles: EditorialArticle[] = [
  {
    id: 'la-puerta-entornada',
    image: '/assets/editorial/comunidad-movimiento.webp',
    category: 'Relatos',
    title: 'La puerta quedó entornada',
    excerpt: 'Una invitación inesperada, una mirada que dura más de la cuenta y esa electricidad que aparece cuando la noche todavía tiene secretos.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Relato de ficción',
    readMinutes: 4,
    featured: true,
    introduction: 'La invitación había llegado sin demasiadas explicaciones: una copa, música baja y gente que no tenía ganas de fingir ser convencional. Al llegar, entendió que aquella noche iba a ser distinta.',
    sections: [
      { heading: 'La primera mirada', paragraphs: ['El departamento tenía las luces cálidas, una playlist lenta y conversaciones que fluían con una naturalidad poco habitual. Nadie parecía apurado. Nadie necesitaba explicar por qué estaba ahí.', 'Ella cruzó la sala con una copa en la mano. Se encontraron los ojos, sonrieron y el resto de la conversación empezó casi sin palabras.'] },
      { heading: 'Una tensión deliciosa', paragraphs: ['Hablaron de viajes, de música y de esas fantasías que suelen quedarse guardadas para el momento adecuado. La complicidad creció entre bromas, silencios cómodos y miradas que regresaban una y otra vez.', 'La noche no prometía nada. Precisamente por eso, todo parecía posible.'] },
      { heading: 'Lo que quedó después', paragraphs: ['Al despedirse, intercambiaron una sonrisa cómplice. No hubo grandes declaraciones: solo la certeza de que algunas noches despiertan preguntas que vale la pena seguir explorando.'] }
    ],
    closing: 'Hay encuentros que empiezan mucho antes del primer beso.'
  },
  {
    id: 'fantasia-en-voz-alta',
    image: '/assets/editorial/cultura-manos.webp',
    category: 'Fantasías',
    title: 'La fantasía que por fin se dijo en voz alta',
    excerpt: 'A veces lo más intenso no es cumplir una fantasía, sino descubrir qué ocurre cuando deja de ser un secreto entre dos.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Deseo y complicidad',
    readMinutes: 5,
    introduction: 'Durante meses había sido una idea recurrente. No era una exigencia ni un plan: era una fantasía que aparecía en conversaciones a media luz y luego volvía a guardarse.',
    sections: [
      { heading: 'El momento de contarlo', paragraphs: ['Una noche decidió decirlo sin adornos. Esperaba sorpresa, quizá una broma. Recibió algo mejor: atención, curiosidad y una pregunta que abrió la conversación.', 'Descubrieron que imaginar juntos podía ser tan estimulante como cualquier posibilidad futura.'] },
      { heading: 'El juego de imaginar', paragraphs: ['La conversación tomó su propio ritmo. Aparecieron detalles, dudas, risas y nuevas ideas. No necesitaban resolverlo todo esa noche; bastaba con disfrutar la confianza de poder hablar sin máscaras.'] },
      { heading: 'Una complicidad distinta', paragraphs: ['Al final, la fantasía ya no pertenecía a una sola persona. Se había convertido en un territorio compartido, abierto a seguir descubriéndose.'] }
    ],
    closing: '¿Qué fantasía cambiaría si pudieras hablarla sin filtros?'
  },
  {
    id: 'una-noche-swinger',
    image: '/assets/editorial/costa-cobalto.webp',
    category: 'Swinging',
    title: 'Nuestra primera noche en ambiente swinger',
    excerpt: 'Nervios, curiosidad y una pareja que decidió salir de la rutina para descubrir el ambiente desde dentro.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Experiencia compartida',
    readMinutes: 5,
    introduction: 'Habían conversado el tema muchas veces. La curiosidad estaba ahí, pero también las preguntas. Cuando finalmente decidieron conocer una fiesta liberal, lo hicieron sin expectativas rígidas.',
    sections: [
      { heading: 'Entrar en otro ambiente', paragraphs: ['La música, las conversaciones y la naturalidad de las personas les quitaron parte de los nervios. Descubrieron que no existía una sola manera de vivir el ambiente: cada pareja tenía su propio estilo.', 'Observar, conversar y dejarse llevar por la noche fue suficiente para empezar.'] },
      { heading: 'Descubrir a su propio ritmo', paragraphs: ['Conocieron personas, escucharon experiencias y encontraron afinidades inesperadas. Lo interesante no fue cumplir un guion, sino comprobar que podían decidir juntos qué les atraía y qué preferían dejar pasar.'] },
      { heading: 'El regreso', paragraphs: ['Volvieron a casa con nuevas conversaciones pendientes y una sensación de complicidad renovada. La experiencia había sido suya, sin comparaciones ni expectativas ajenas.'] }
    ],
    closing: 'El ambiente es diverso. Cada pareja escribe su propia experiencia.'
  },
  {
    id: 'deseo-sin-rutina',
    image: '/assets/editorial/convivencia-respeto.webp',
    category: 'Deseo',
    title: 'Cuando la rutina deja espacio para el deseo',
    excerpt: 'Una mirada distinta, un plan improvisado y el placer de volver a sorprenderse juntos.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Vida íntima',
    readMinutes: 3,
    introduction: 'No siempre hace falta una gran aventura para cambiar el tono de una noche. A veces basta con romper el piloto automático y recuperar la curiosidad.',
    sections: [
      { heading: 'Cambiar el escenario', paragraphs: ['Una cena fuera, una habitación distinta o una invitación inesperada pueden transformar una noche común. El deseo también se alimenta de anticipación y novedad.', 'La clave está en dejar espacio para lo espontáneo, sin convertirlo en una obligación.'] },
      { heading: 'Volver a mirarse', paragraphs: ['Cuando la conversación sale de la lista de pendientes, aparecen otros temas: lo que atrae, lo que provoca curiosidad y aquello que ambos quieren descubrir.'] },
      { heading: 'La noche es de ustedes', paragraphs: ['No hay fórmulas universales. Cada pareja encuentra su propio lenguaje, sus códigos y sus maneras de mantener viva la complicidad.'] }
    ],
    closing: 'La rutina no tiene por qué escribir siempre el mismo final.'
  }
];
