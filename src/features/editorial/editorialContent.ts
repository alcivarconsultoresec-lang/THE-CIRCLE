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
    image: 'https://images.pexels.com/photos/4290084/pexels-photo-4290084.jpeg?cs=srgb&dl=pexels-dihandrea-4290084.jpg&fm=jpg',
    category: 'Relatos',
    title: 'No vinimos a mirar el reloj',
    excerpt: 'Una pareja, una fiesta liberal y esa conversación que empieza con una mirada y termina con una invitación para seguir la noche.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Ficción adulta',
    readMinutes: 3,
    featured: true,
    introduction: 'Llegamos juntos. Ella llevaba ese vestido que sabe que me desarma y yo ya había entendido, desde que bajamos del auto, que no íbamos a pasar inadvertidos. No fuimos a buscar una charla sobre relaciones: queríamos música, gente atractiva y la posibilidad de que apareciera alguien con quien compartir la noche.',
    sections: [
      { heading: 'La conversación empezó sin rodeos', paragraphs: ['En la barra conocimos a una pareja. Primero fueron las bromas, después las miradas y finalmente esa pregunta que todos entendimos: «¿Ustedes vienen a jugar o solo a conocer el ambiente?».', 'Nos reímos. Hablamos de lo que nos calentaba la idea de probar, de lo que no nos interesaba y de las ganas de dejar que la química hiciera su parte.'] },
      { heading: 'Una invitación concreta', paragraphs: ['Más tarde nos propusieron continuar la noche en un espacio privado. Nos miramos, nos dimos un segundo y decidimos juntos. Hubo besos, cercanía y una complicidad que no estaba en nuestros planes cuando salimos de casa.', 'No necesitábamos convertirlo en una promesa. Era una noche, cuatro adultos y ganas compartidas.'] },
      { heading: 'El mensaje que llegó al día siguiente', paragraphs: ['Al despertar apareció un mensaje: «¿Cuándo repetimos?». Ella sonrió antes de contestar. La noche ya tenía segunda parte, al menos en nuestra imaginación.'] }
    ],
    closing: '¿Te ha pasado? En THE CIRCLE queremos leer historias, confesiones y planes que no se cuentan en cualquier parte.'
  },
  {
    id: 'fantasia-compartida',
    image: 'https://images.pexels.com/photos/29474750/pexels-photo-29474750.jpeg?cs=srgb&dl=pexels-luxo-filler-126284417-29474750.jpg&fm=jpg',
    category: 'Fantasías',
    title: 'El trío dejó de ser una conversación pendiente',
    excerpt: 'Llevaban meses fantaseando con sumar a alguien. Esta vez dejaron de insinuarlo y se atrevieron a hablar claro.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fantasía compartida',
    readMinutes: 3,
    introduction: 'La fantasía aparecía cada vez que salían, cada vez que veían a alguien que les atraía y cada vez que la conversación se ponía un poco más atrevida. Querían un trío. No como una idea abstracta: querían conocer a una tercera persona, sentir química y ver si el deseo era mutuo.',
    sections: [
      { heading: 'Esta vez lo dijimos', paragraphs: ['«Me gustaría que fuéramos tres», dijo ella. Él no respondió con una broma ni cambió de tema. Le contó que también lo había imaginado y que le excitaba encontrar a alguien que quisiera lo mismo.', 'La conversación pasó de la fantasía a los perfiles, los mensajes y las posibilidades reales.'] },
      { heading: 'De los mensajes al encuentro', paragraphs: ['Apareció alguien con quien la conversación fluyó desde el primer minuto. Hubo coqueteo, preguntas directas y una invitación a conocerse sin vender una noche perfecta antes de tiempo.', 'Todavía no sabían qué iba a pasar. Y precisamente eso era parte de la expectativa.'] }
    ],
    closing: '¿Trío, alguien nuevo, una fantasía que ya quieres sacar del chat? Cuéntalo sin disfrazarlo.'
  },
  {
    id: 'codigo-swinger',
    image: 'https://images.pexels.com/photos/4290084/pexels-photo-4290084.jpeg?cs=srgb&dl=pexels-dihandrea-4290084.jpg&fm=jpg',
    category: 'Swinging',
    title: 'La fiesta no terminó cuando se apagó la música',
    excerpt: 'Una casa llena de parejas, miradas cómplices y una invitación que cambió el rumbo de la noche.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fiesta liberal',
    readMinutes: 3,
    introduction: 'La invitación era clara: fiesta liberal, adultos, música y ganas de conocer gente. Llegamos en pareja, sin expectativas de que todo ocurriera, pero con la disposición de conversar y dejarnos sorprender.',
    sections: [
      { heading: 'El ambiente se encargó del resto', paragraphs: ['Había parejas que ya se conocían, otras que llegaban por primera vez y personas solteras que no estaban ahí para quedarse mirando el teléfono. La conversación saltaba de una mesa a otra.', 'Conocimos a otra pareja. Nos gustamos, lo dijimos y dejamos de fingir que solo hablábamos de música.'] },
      { heading: 'Cuatro personas, una misma intención', paragraphs: ['La noche siguió entre besos, risas y pausas para hablar. Nadie tenía que adivinar lo que quería el resto: lo conversamos de frente y decidimos sobre la marcha.', 'Nos fuimos tarde, con nuevos contactos y una invitación abierta para la próxima reunión.'] }
    ],
    closing: '¿Eres de fiestas swinger, estás buscando tu primera experiencia o quieres encontrar otra pareja? Este espacio también es para eso.'
  },
  {
    id: 'mirar-tambien-es-jugar',
    image: 'https://images.pexels.com/photos/8080278/pexels-photo-8080278.jpeg?cs=srgb&dl=pexels-anna-alexes-18139455-8080278.jpg&fm=jpg',
    category: 'Voyeurismo',
    title: 'A ella le gusta mirar. Y no piensa disculparse',
    excerpt: 'No quiere ser el centro de todas las miradas. Le excita observar, elegir su lugar y disfrutar el ambiente a su manera.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Confesión',
    readMinutes: 2,
    introduction: '«Me gusta mirar». Lo dijo sin bajar la voz y sin buscar una explicación elegante. Le atraen las fiestas donde pasan cosas, las miradas que se cruzan y la tensión de estar cerca sin tener que convertirse en protagonista.',
    sections: [
      { heading: 'Su fantasía, sus reglas', paragraphs: ['A veces va con su pareja; otras, prefiere conversar y observar. No necesita que cada encuentro termine en algo más. Le basta con elegir dónde estar y disfrutar lo que le provoca el ambiente.', 'Su pareja conoce ese gusto y no intenta decidir por ella. Esa libertad es parte de lo que la hace volver.'] },
      { heading: 'No hay una sola forma de jugar', paragraphs: ['En una fiesta conocieron a otras personas que entendían perfectamente esa dinámica. Hubo coqueteo, complicidad y una conversación que siguió durante días.', 'Ella volvió a casa con la sensación de no tener que justificar lo que le gusta.'] }
    ],
    closing: '¿Te gusta mirar, dejarte mirar o alternar? Las confesiones también tienen lugar aquí.'
  },
  {
    id: 'texturas-y-rituales',
    image: 'https://images.pexels.com/photos/25663/pexels-photo.jpg?cs=srgb&dl=pexels-reneterp-25663.jpg&fm=jpg',
    category: 'Fetichismos',
    title: 'Tacones, cuero y ese gusto que enciende todo',
    excerpt: 'Un par de tacones bastó para abrir una conversación sobre fetiches, juegos de roles y deseos muy concretos.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Gustos y fetiches',
    readMinutes: 2,
    introduction: 'A él le vuelven loco los tacones altos, el cuero negro y ciertos detalles que para otros pasarían inadvertidos. No buscaba una charla clínica sobre fetichismos. Quería encontrar a alguien que entendiera por qué esos detalles le encienden tanto.',
    sections: [
      { heading: 'Decir lo que realmente te gusta', paragraphs: ['La conversación empezó con una foto de un look y pronto pasó a los gustos que cada uno suele guardar para la intimidad. Él habló de tacones y cuero; ella, de juegos de roles y de tomar la iniciativa.', 'Por primera vez en mucho tiempo, ninguno tuvo que traducir sus deseos para sonar más convencional.'] },
      { heading: 'La curiosidad tuvo respuesta', paragraphs: ['Intercambiaron ideas, bromas y una invitación para conocerse. No todo tenía que ocurrir esa noche: bastaba con encontrar a alguien que compartiera el código.'] }
    ],
    closing: 'Lencería, pies, cuero, tacones, disfraces, roles: ¿qué detalle te vuelve loco?'
  },
  {
    id: 'piel-y-libertad',
    image: 'https://images.pexels.com/photos/7693777/pexels-photo-7693777.jpeg?cs=srgb&dl=pexels-koolshooters-7693777.jpg&fm=jpg',
    category: 'Nudismo',
    title: 'Una noche sin ropa y sin ganas de fingir',
    excerpt: 'Una junta nudista reunió a desconocidos que querían conversar, conocer gente y disfrutar de estar al natural.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Nudismo y encuentros',
    readMinutes: 2,
    introduction: 'La invitación decía lo necesario: una reunión nudista para adultos. Llegaron parejas, personas solteras y gente que simplemente quería pasar una noche distinta, sin convertir la desnudez en una actuación.',
    sections: [
      { heading: 'La ropa dejó de ser el tema', paragraphs: ['Después de los primeros saludos, la conversación se soltó. Hablaron de fiestas, viajes, sexo, fantasías y próximos panoramas. La desnudez era parte del ambiente; cada quien decidía cómo vivirlo.', 'Entre risas aparecieron nuevas afinidades y más de una invitación para volver a encontrarse.'] },
      { heading: 'La próxima reunión ya se conversa', paragraphs: ['Al despedirse, varios intercambiaron contactos. Algunos buscaban nuevas amistades; otros querían conocer más gente del ambiente liberal.', 'La noche terminó, pero el chat siguió activo.'] }
    ],
    closing: '¿Te interesa el nudismo, las juntas al natural o conocer gente que viva el cuerpo sin tanto protocolo? Participa.'
  }
];
