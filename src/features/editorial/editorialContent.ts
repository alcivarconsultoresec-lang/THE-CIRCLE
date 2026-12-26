export type EditorialCategory = 'Consentimiento' | 'Bienestar' | 'Cultura' | 'Exploración';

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

export const editorialCategories = ['Todas', 'Consentimiento', 'Bienestar', 'Cultura', 'Exploración'] as const;

export const editorialArticles: EditorialArticle[] = [
  {
    id: 'consentimiento-conversacion',
    image: '/assets/editorial/hedonismo-mesa.webp',
    category: 'Consentimiento',
    title: 'El deseo se disfruta mejor cuando se habla',
    excerpt: 'El consentimiento no enfría el deseo: crea el espacio para que cada persona pueda elegir, proponer, cambiar de idea y disfrutar sin presión.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Guía esencial',
    readMinutes: 5,
    featured: true,
    introduction: 'Hablar de consentimiento no le quita espontaneidad a un encuentro. Le da a cada persona la libertad real de participar, cambiar de opinión y expresar lo que necesita.',
    sections: [
      { heading: 'Un sí debe ser libre', paragraphs: ['El consentimiento solo existe cuando cada persona puede decidir sin miedo, insistencia, manipulación ni consecuencias por decir que no. El silencio, la duda o la falta de respuesta no equivalen a un sí.', 'Tampoco se presume por la ropa, el coqueteo, una conversación anterior, una relación o una experiencia compartida en el pasado.'] },
      { heading: 'Es específico y puede cambiar', paragraphs: ['Aceptar una actividad no significa aceptar todas las demás. Cada límite merece ser escuchado y cualquier persona puede detenerse o cambiar de opinión en cualquier momento.', 'Preguntar, escuchar y comprobar cómo se siente la otra persona no interrumpe la conexión: permite que sea genuina.'] },
      { heading: 'Cómo llevarlo a la práctica', paragraphs: ['No hace falta convertirlo en un interrogatorio. Una pregunta sencilla y una escucha atenta pueden abrir un diálogo honesto. Lo importante es que la respuesta pueda ser negativa sin presión.'], bullets: ['Pregunta sin dar por hecho la respuesta.', 'Escucha también las pausas y las señales de incomodidad.', 'Respeta un no sin pedir explicaciones.', 'Si hay dudas, detente y conversa.', 'Acuerda límites y cuidados antes de avanzar.'] }
    ],
    closing: 'La confianza no se exige: se construye cuando todas las personas pueden elegir con libertad.'
  },
  {
    id: 'limites-sin-culpa',
    image: '/assets/editorial/nudismo-editorial.webp',
    category: 'Bienestar',
    title: 'Saber lo que quieres también es parte del deseo',
    excerpt: 'Explorar no significa decir que sí a todo. Reconocer tus ganas, tus dudas y tus noes te permite vivir cada experiencia desde una decisión propia.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Bienestar y vínculos',
    readMinutes: 4,
    introduction: 'Un límite no es un castigo ni una negociación pendiente. Es información sobre lo que necesitas para sentirte tranquilo, respetado y en control de tus decisiones.',
    sections: [
      { heading: 'Tus límites pueden evolucionar', paragraphs: ['Lo que hoy te acomoda puede cambiar con el tiempo, con la persona o con el contexto. No tienes que mantener una decisión solo para parecer coherente.', 'Reconocer un cambio y comunicarlo con claridad es más honesto que continuar por compromiso.'] },
      { heading: 'Comunicar no significa justificar', paragraphs: ['Puedes explicar lo que quieras compartir, pero no estás obligado a entregar detalles íntimos para que tu límite sea válido. Un “prefiero que no” es una respuesta completa.', 'La otra persona puede tener una preferencia distinta. La compatibilidad se descubre conversando, no intentando convencer.'] },
      { heading: 'Una práctica sencilla', paragraphs: ['Antes de una situación nueva, piensa qué te entusiasma, qué te genera dudas y qué definitivamente no quieres. No necesitas tener todas las respuestas; basta con darte permiso para pausar.'], bullets: ['Identifica cómo te sientes antes, durante y después.', 'Expresa tus límites en primera persona.', 'Evita prometer algo que todavía no sabes si quieres.', 'Respeta los límites ajenos con la misma claridad.'] }
    ],
    closing: 'Cuidar tus límites no te aleja de los demás. Te permite acercarte sin dejarte de lado.'
  },
  {
    id: 'privacidad-digital',
    image: '/assets/editorial/santiago-velas.webp',
    category: 'Cultura',
    title: 'La intimidad también necesita un espacio seguro',
    excerpt: 'Compartir una parte de ti no significa renunciar al control sobre tus imágenes, conversaciones o datos.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Cultura digital',
    readMinutes: 6,
    introduction: 'Las comunidades digitales pueden abrir espacios de encuentro, pero también requieren decisiones conscientes sobre qué compartimos, con quién y bajo qué condiciones.',
    sections: [
      { heading: 'Piensa antes de publicar', paragraphs: ['Una fotografía o un mensaje pueden circular fuera del contexto original. Antes de compartir, considera si la imagen revela datos personales, ubicaciones, rostros de terceros o detalles que no quieres hacer públicos.', 'Evita publicar información de otras personas sin su autorización. La confianza de una comunidad también depende de cómo cuidamos lo que recibimos.'] },
      { heading: 'Tu consentimiento no se transfiere', paragraphs: ['Aceptar que alguien vea una imagen no significa aceptar que la guarde, capture, reenvíe o publique. Cada uso adicional requiere permiso.', 'Si alguien comparte contenido íntimo sin autorización, la responsabilidad es de quien vulnera la privacidad, no de quien confió.'] },
      { heading: 'Hábitos que ayudan', paragraphs: ['La seguridad digital no depende de una única configuración. Es una combinación de criterio, controles y respeto mutuo.'], bullets: ['Usa contraseñas únicas y activa la autenticación adicional cuando esté disponible.', 'Revisa la audiencia y la visibilidad antes de publicar.', 'No compartas capturas ni datos privados de otras personas.', 'Desconfía de solicitudes de dinero, códigos o material bajo presión.', 'Reporta conductas que vulneren la privacidad.'] }
    ],
    closing: 'La intimidad merece cuidado dentro y fuera de la pantalla. La privacidad también es una responsabilidad colectiva.'
  },
  {
    id: 'curiosidad-exploracion',
    image: '/assets/editorial/fetichismos-editorial.webp',
    category: 'Exploración',
    title: 'La curiosidad es el comienzo, no una promesa',
    excerpt: 'Preguntar, imaginar y descubrir abre posibilidades. No te obliga a llevarlas a la práctica ni a demostrarle nada a nadie.',
    author: 'Redacción THE CIRCLE',
    dateLabel: 'Ideas para conversar',
    readMinutes: 4,
    introduction: 'La curiosidad puede abrir conversaciones y ayudarte a conocerte mejor. No es una promesa, una deuda ni una obligación de llevar cada idea a la práctica.',
    sections: [
      { heading: 'Distingue imaginar de decidir', paragraphs: ['Puedes sentir interés por un tema y preferir mantenerlo en el terreno de la conversación o la fantasía. No tienes que demostrar nada ni convertir cada inquietud en una experiencia.', 'Date tiempo para descubrir qué te atrae, qué no entiendes todavía y qué prefieres dejar de lado.'] },
      { heading: 'Conversar sin presionar', paragraphs: ['Compartir una pregunta requiere un entorno donde la otra persona también pueda responder con libertad. La curiosidad es mutua cuando nadie intenta dirigir la respuesta.', 'Evita convertir las preferencias ajenas en etiquetas o expectativas. Cada persona tiene su propio ritmo.'] },
      { heading: 'Un punto de partida', paragraphs: ['Puedes empezar por preguntas abiertas y escuchar sin buscar una conclusión inmediata.'], bullets: ['¿Qué tema te gustaría entender mejor?', '¿Qué te hace sentir cómodo al conversar?', '¿Hay algo que prefieres no abordar?', '¿Qué necesitarías para sentirte respetado?'] }
    ],
    closing: 'No hay una meta que alcanzar. Conocerte también significa reconocer lo que no quieres.'
  }
];
