export type EditorialCategory = 'Relatos' | 'Fantasías' | 'Swinging' | 'Fetichismos' | 'Voyeurismo' | 'Nudismo';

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

export const editorialArticles: EditorialArticle[] = [
  {
    id: 'la-puerta-entornada',
    image: '/assets/editorial/swingers-editorial.webp',
    category: 'Relatos',
    title: 'La puerta quedó entornada',
    excerpt: 'Fueron a una fiesta de parejas sin saber con quién terminarían conversando. Volvieron a casa con una historia que no esperaban.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Relato de ficción',
    readMinutes: 4,
    featured: true,
    introduction: 'Llegaron juntos, arreglados para salir y con una idea bastante clara: conocer gente, mirar el ambiente y dejar que la noche sorprendiera. En el salón había parejas, personas solteras, música fuerte y conversaciones que no se quedaban precisamente en el clima.',
    sections: [
      { heading: 'La mirada que se repite', paragraphs: ['Ella cruzó miradas con un hombre junto a la barra. Después conoció a su pareja. La conversación fue directa, con humor y sin fingir que estaban ahí por casualidad.', 'Su compañero se sumó. Hablaron de fiestas, fantasías y de lo que cada uno estaba dispuesto a vivir. La atracción estaba sobre la mesa; nadie necesitaba disfrazarla de otra cosa.'] },
      { heading: 'Una invitación sin vueltas', paragraphs: ['La música cambió y el grupo se acercó a una zona más tranquila. Hubo besos, risas y una propuesta para seguir la noche en privado. Antes de moverse, dejaron claras sus ganas y aquello que no estaba sobre la mesa.', 'La puerta quedó entornada. Afuera seguía la fiesta; adentro empezaba otra historia.'] },
      { heading: 'La conversación del día siguiente', paragraphs: ['Al volver a casa repasaron cada detalle. No todo salió como lo habían imaginado, pero sí hubo química, complicidad y una anécdota que todavía les hacía sonreír.', 'A veces una buena noche no necesita prometer nada más que ganas de repetir el plan.'] }
    ],
    closing: 'Si te atraen las fiestas de parejas, quizás tu próxima historia empiece con una invitación.'
  },
  {
    id: 'fantasia-compartida',
    image: '/assets/editorial/cultura-seda.webp',
    category: 'Fantasías',
    title: 'Esa fantasía ya no es un secreto',
    excerpt: 'Llevaba meses imaginando un encuentro distinto. Una noche decidió contarlo sin eufemismos y recibió la respuesta que esperaba.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fantasías',
    readMinutes: 4,
    introduction: 'No era una idea nueva. La había pensado muchas veces, pero siempre encontraba una excusa para dejarla para después. Esa noche, entre mensajes y una copa de vino, decidió hablar claro: quería probar algo diferente y quería saber si a su pareja también le calentaba la idea.',
    sections: [
      { heading: 'Decirlo de frente', paragraphs: ['La confesión llegó sin discurso preparado. Habló de curiosidad, de sumar a alguien más y de la fantasía de compartir una noche con otra pareja.', 'La respuesta fue una sonrisa y una pregunta concreta: «¿Y cómo te gustaría que fuera?». Por primera vez, la fantasía dejó de ser un secreto individual.'] },
      { heading: 'Ponerle nombres y posibilidades', paragraphs: ['Buscaron perfiles, conversaron sobre qué les atraía y empezaron a imaginar el encuentro. No estaban buscando una escena perfecta: querían personas reales, química y ganas compatibles.', 'La conversación se alargó bastante más de lo previsto. El plan todavía no tenía fecha, pero ya tenía protagonistas posibles.'] }
    ],
    closing: 'Hay fantasías que cambian de intensidad cuando por fin se dicen en voz alta.'
  },
  {
    id: 'codigo-swinger',
    image: '/assets/editorial/swingers-editorial.webp',
    category: 'Swinging',
    title: 'Código de una noche swinger',
    excerpt: 'Una pareja llega a su primera fiesta liberal: curiosidad, miradas, otras parejas y la posibilidad de cruzar una nueva frontera.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Ambiente swinger',
    readMinutes: 5,
    introduction: 'Se prepararon juntos. Habían hablado de la fiesta durante semanas y tenían ganas de conocer el ambiente swinger de primera mano. No iban a quedarse en casa leyendo experiencias ajenas: querían salir, conversar y ver con quién aparecía la química.',
    sections: [
      { heading: 'Entrar y reconocer el ambiente', paragraphs: ['La casa tenía música, luces bajas y grupos que conversaban con naturalidad. Había parejas de distintas edades, personas solteras y gente que ya se conocía de otras fiestas.', 'Una conversación en la barra terminó en risas y una invitación a conocer el resto de la casa. La noche empezó a tomar temperatura.'] },
      { heading: 'Cuando aparece la química', paragraphs: ['Conocieron a otra pareja que también buscaba compartir una experiencia. Hablaron sin rodeos de sus gustos, de lo que les atraía y de hasta dónde querían llegar esa noche.', 'Hubo besos y caricias; también pausas para conversar y decidir juntos cómo seguir. La experiencia fue de los cuatro, no una expectativa impuesta por nadie.'] },
      { heading: 'Salir con ganas de otra fiesta', paragraphs: ['Al despedirse intercambiaron contactos. En el camino de vuelta hablaron de lo que más les gustó y de las personas que les gustaría volver a ver.', 'Ya tenían un nuevo plan en mente.'] }
    ],
    closing: 'El ambiente swinger se descubre mejor cuando hay química y ganas de participar.'
  },
  {
    id: 'mirar-tambien-es-jugar',
    image: '/assets/editorial/voyeurismo-editorial.webp',
    category: 'Voyeurismo',
    title: 'Mirar también es parte del juego',
    excerpt: 'No todo el mundo quiere ser protagonista. A veces la fantasía está en observar, dejarse llevar por el ambiente y compartir esa tensión.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Voyeurismo',
    readMinutes: 3,
    introduction: 'A ella le gustaba mirar. No buscaba convertirse en el centro de la fiesta ni participar en cada encuentro. Le atraía la energía de un ambiente liberal, las miradas cómplices y la posibilidad de disfrutar a su manera.',
    sections: [
      { heading: 'Elegir dónde estar', paragraphs: ['En la fiesta encontró un espacio desde donde podía observar sin sentirse expuesta. Su pareja sabía que esa era parte de su fantasía y no intentó convertirla en algo distinto.', 'La noche avanzó entre conversaciones, escenas sugerentes y esa mezcla de curiosidad y excitación que la había llevado hasta ahí.'] },
      { heading: 'Compartir la fantasía', paragraphs: ['Más tarde conversaron con otra pareja que entendía perfectamente ese gusto. Hablaron de lo que les atraía y de cómo disfrutar el ambiente sin presiones.', 'Para ella, poder mirar, elegir y cambiar de opinión era justamente lo que hacía interesante la experiencia.'] }
    ],
    closing: 'Hay muchas maneras de vivir una fantasía. La tuya no tiene que parecerse a la de nadie.'
  },
  {
    id: 'texturas-y-rituales',
    image: '/assets/editorial/fetichismos-editorial.webp',
    category: 'Fetichismos',
    title: 'Tacones, cuero y una debilidad confesada',
    excerpt: 'Un detalle bastó para encender la conversación: tacones altos, cuero negro y un gusto que por fin se atrevió a contar.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fetichismos',
    readMinutes: 4,
    introduction: 'A él le encantaban los tacones. También el cuero, ciertos sonidos y los pequeños rituales antes de salir. Nunca lo había escondido del todo, pero tampoco encontraba el momento para hablarlo con alguien nuevo.',
    sections: [
      { heading: 'Un gusto muy suyo', paragraphs: ['La conversación empezó con una foto de un look y terminó hablando de fetiches. Ella contó los suyos; él dejó de medir cada palabra y explicó qué detalles le atraían.', 'No buscaban impresionar ni justificar sus preferencias. Querían encontrar a alguien con quien compartirlas sin convertir la conversación en un interrogatorio.'] },
      { heading: 'La complicidad está en los detalles', paragraphs: ['Entre bromas y mensajes fueron descubriendo coincidencias. Una invitación a salir quedó dando vueltas, junto con la promesa de elegir juntos el próximo panorama.', 'A veces el primer paso no es una gran confesión: es encontrar a alguien que entienda ese pequeño detalle que a ti te vuelve loco.'] }
    ],
    closing: 'Tacones, cuero, lencería, pies, juegos de roles: cada quien tiene sus gustos. ¿Cuál es el tuyo?'
  },
  {
    id: 'piel-y-libertad',
    image: '/assets/editorial/nudismo-editorial.webp',
    category: 'Nudismo',
    title: 'Piel, libertad y una noche sin etiquetas',
    excerpt: 'Una invitación a una junta nudista terminó en una noche de cuerpos al natural, conversaciones atrevidas y nuevas amistades.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Nudismo',
    readMinutes: 3,
    introduction: 'La invitación decía «ven como eres». La casa reunía a personas que disfrutaban del nudismo y querían compartir una noche distinta. Algunos llegaron en pareja, otros por su cuenta; todos sabían qué tipo de panorama habían aceptado.',
    sections: [
      { heading: 'Dejar la ropa en segundo plano', paragraphs: ['Al principio hubo saludos y alguna risa nerviosa. Después, la ropa dejó de ser tema y la conversación tomó el protagonismo: viajes, fantasías, fiestas y próximos encuentros.', 'La desnudez era parte del ambiente, no una obligación ni una promesa de acceso al cuerpo de nadie. Cada persona vivía la noche a su ritmo.'] },
      { heading: 'Una noche que abre otros planes', paragraphs: ['Conocieron gente con intereses parecidos y terminaron hablando de organizar otra junta. Algunos buscaban amistades; otros querían explorar el ambiente liberal con nuevas personas.', 'Se fueron con contactos, invitaciones y ganas de repetir.'] }
    ],
    closing: 'Nudismo, libertad y gente sin prejuicios: así también se puede empezar una buena historia.'
  }
];
