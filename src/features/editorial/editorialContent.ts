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
    excerpt: 'La música seguía sonando. En el salón, las miradas ya habían dicho bastante más que las presentaciones.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Relato de ficción',
    readMinutes: 4,
    featured: true,
    introduction: 'Llegaron juntos, aunque cada uno llevaba su propia curiosidad. La casa estaba llena de desconocidos, copas a medio terminar y conversaciones que parecían tener una segunda intención.',
    sections: [
      { heading: 'Una mirada que vuelve', paragraphs: ['Ella lo notó al otro lado del salón. No fue una mirada fugaz: se encontraron una vez, siguieron hablando y volvieron a buscarse entre la gente.', 'Su pareja lo advirtió y sonrió. Aquella noche habían salido precisamente para dejar que la curiosidad tuviera espacio.'] },
      { heading: 'La invitación', paragraphs: ['La conversación se acercó, las bromas perdieron formalidad y la música pareció bajar de volumen. Nadie tenía prisa por ponerle nombre a lo que estaba ocurriendo.', 'La puerta quedó entornada. La noche, abierta.'] },
      { heading: 'Lo que no se cuenta en la despedida', paragraphs: ['Al volver a casa, todavía tenían mucho que comentar. Algunas noches terminan cuando amanece; otras se quedan dando vueltas durante días.'] }
    ],
    closing: 'Hay noches que empiezan con una mirada y no terminan al salir.'
  },
  {
    id: 'fantasia-compartida',
    image: '/assets/editorial/cultura-seda.webp',
    category: 'Fantasías',
    title: 'Esa fantasía ya no es un secreto',
    excerpt: 'Una confesión a media luz cambió el tono de la noche. Lo que vino después quedó entre los dos.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fantasías',
    readMinutes: 4,
    introduction: 'No era la primera vez que lo imaginaba. Sí era la primera vez que se atrevía a decirlo sin rodeos. La respuesta no fue silencio: fue una sonrisa que invitaba a seguir.',
    sections: [
      { heading: 'Decirlo cambia todo', paragraphs: ['Las palabras salieron despacio, casi como una provocación. La sorpresa duró apenas un instante antes de convertirse en complicidad.', 'De pronto, aquella idea que parecía lejana estaba ahí, compartida, tomando forma en la imaginación de ambos.'] },
      { heading: 'El juego continúa', paragraphs: ['No hicieron promesas. Se permitieron jugar con la idea, sumar detalles y descubrir cuánto podía encender una conversación sin necesidad de resolverla esa misma noche.'] }
    ],
    closing: 'Algunas fantasías se disfrutan desde el primer momento en que se comparten.'
  },
  {
    id: 'codigo-swinger',
    image: '/assets/editorial/swingers-editorial.webp',
    category: 'Swinging',
    title: 'Código de una noche swinger',
    excerpt: 'Una pareja, una fiesta privada y esa mezcla de nervios y expectación que se siente antes de cruzar la entrada.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Ambiente swinger',
    readMinutes: 5,
    introduction: 'Se arreglaron sin apuro. Habían hablado de la fiesta durante semanas y, aunque conocían el ambiente por historias ajenas, vivirlo juntos era otra cosa.',
    sections: [
      { heading: 'La llegada', paragraphs: ['La casa tenía luz tenue, música envolvente y grupos que conversaban con familiaridad. La primera copa ayudó a romper el hielo; las primeras sonrisas hicieron el resto.', 'No había un único tipo de pareja ni una sola forma de estar ahí. Esa diversidad era parte del atractivo.'] },
      { heading: 'La noche toma su ritmo', paragraphs: ['Entre conversaciones y miradas, fueron descubriendo qué les atraía. Se movieron juntos, se separaron para conversar y volvieron a encontrarse con nuevas historias que contar.'] }
    ],
    closing: 'Cada pareja tiene su propio código. La noche solo pone el escenario.'
  },
  {
    id: 'mirar-tambien-es-jugar',
    image: '/assets/editorial/voyeurismo-editorial.webp',
    category: 'Voyeurismo',
    title: 'Mirar también es parte del juego',
    excerpt: 'La curiosidad, la atmósfera y el placer de observar sin convertirse en el centro de la escena.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Voyeurismo',
    readMinutes: 3,
    introduction: 'Hay quienes disfrutan del protagonismo y quienes prefieren la intensidad discreta de observar. En ciertos ambientes, ambas formas de vivir la noche conviven.',
    sections: [
      { heading: 'El lugar desde donde miras', paragraphs: ['Una luz cálida, música baja y una escena que se desarrolla sin prisa. Para algunas personas, la emoción está en mirar, captar gestos y dejar volar la imaginación.', 'No todo deseo necesita ocupar el centro de la habitación.'] },
      { heading: 'La complicidad silenciosa', paragraphs: ['Una mirada compartida puede decirlo todo. A veces el recuerdo más intenso de una noche es precisamente aquello que se observó desde cierta distancia.'] }
    ],
    closing: 'No todas las historias necesitan el mismo punto de vista.'
  },
  {
    id: 'texturas-y-rituales',
    image: '/assets/editorial/fetichismos-editorial.webp',
    category: 'Fetichismos',
    title: 'Texturas, tacones y pequeños rituales',
    excerpt: 'Un universo de detalles, códigos y preferencias que convierten lo cotidiano en una escena personal.',
    author: 'Voces de THE CIRCLE',
    dateLabel: 'Fetichismos',
    readMinutes: 4,
    introduction: 'Para algunas personas, el deseo está en los detalles: una textura, una prenda, un sonido o un ritual que transforma por completo el ambiente.',
    sections: [
      { heading: 'El poder del detalle', paragraphs: ['No hay un catálogo universal de gustos. Cada persona tiene sus propios detonantes, asociaciones y formas de construir una atmósfera.', 'A veces basta un detalle mínimo para cambiar la energía de un encuentro.'] },
      { heading: 'Un lenguaje propio', paragraphs: ['Los fetichismos forman parte de un universo amplio y diverso. Lo que para alguien es cotidiano, para otra persona puede ser el centro de toda una fantasía.'] }
    ],
    closing: 'El deseo también vive en los detalles.'
  },
  {
    id: 'piel-y-libertad',
    image: '/assets/editorial/nudismo-editorial.webp',
    category: 'Nudismo',
    title: 'Piel, libertad y una noche sin etiquetas',
    excerpt: 'Un ambiente donde la ropa deja de ser protagonista y la naturalidad cambia la forma de encontrarse.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Nudismo',
    readMinutes: 3,
    introduction: 'La primera impresión fue la naturalidad. Nadie parecía estar pendiente de impresionar a los demás. La experiencia tenía más que ver con sentirse libre que con llamar la atención.',
    sections: [
      { heading: 'Otra forma de estar', paragraphs: ['El cuerpo deja de ser una presentación y pasa a ser simplemente parte del paisaje. La conversación fluye, las diferencias se vuelven visibles y la noche pierde algunas de sus formalidades.', 'La comodidad de cada persona marca su propia experiencia.'] },
      { heading: 'Una noche diferente', paragraphs: ['Al final, lo que más recordaron no fue una imagen concreta, sino la sensación de haber compartido un ambiente distinto, lejos de las expectativas habituales.'] }
    ],
    closing: 'La libertad también puede sentirse en la sencillez.'
  }
];
