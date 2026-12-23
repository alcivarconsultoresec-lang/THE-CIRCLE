export interface SubgroupDimension {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  logoSrc: string;
  photoSrc?: string;
  photoAlt: string;
  surface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  ruleColor: string;
  logoBlend: 'normal' | 'multiply' | 'lighten';
  moodLabel: string;
}

export type BlogCategory =
  | 'Consentimiento'
  | 'Sexualidad'
  | 'Exploración'
  | 'Cultura'
  | 'Comunidad'
  | 'Experiencias';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  index: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  readingTime: string;
  coverBg: string;
  coverInk: string;
  coverAccent: string;
  coverMotif: 'rings' | 'horizon' | 'grid' | 'arch' | 'waves' | 'orbit';
  coverAlt: string;
  coverImage: string;
  intro: string;
  sections: BlogSection[];
  closingNote: string;
}

export interface ExperienceSlot {
  id: string;
  origin: 'partner' | 'propia';
  originLabel: string;
  category: string;
  title: string;
  summary: string;
  status: string;
  imageSrc?: string;
  imageAlt: string;
  plateBg: string;
  plateAccent: string;
}

export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const BRAND_ASSETS = {
  markCoral: asset('/assets/brand/the-circle-mark-coral.png'),
  markIvory: asset('/assets/brand/the-circle-mark-ivory.png'),
  lockupPrincipal: asset('/assets/brand/lockup-principal.webp'),
  lockupSantiago: asset('/assets/brand/lockup-santiago.webp'),
  isotipoAprobado: asset('/assets/brand/isotipo-aprobado.webp'),
  isotipoCobalto: asset('/assets/brand/isotipo-cobalto.webp'),
};

export const SECTION_PHOTOS = {
  hero: asset('/assets/editorial/hero-santiago.webp'),
  universe: asset('/assets/editorial/universe-ivory.webp'),
  communityPrimary: asset('/assets/editorial/comunidad-encuentro.webp'),
  communitySecondary: asset('/assets/editorial/comunidad-movimiento.webp'),
  coexistence: asset('/assets/editorial/convivencia-respeto.webp'),
  whatsapp: asset('/assets/editorial/whatsapp-dialogo.webp'),
  join: asset('/assets/editorial/incorporacion-bienvenida.webp'),
  manifesto: asset('/assets/editorial/manifiesto-editorial.webp'),
};

/**
 * Canal de contacto editable para el borrador mailto del formulario local.
 * No existe base de datos conectada en esta fase del repositorio.
 */
export const CONTACT_EMAIL_DRAFT = '';

export const SUBGROUP_DIMENSIONS: SubgroupDimension[] = [
  {
    id: 'swingers',
    index: '01',
    title: 'Swingers',
    subtitle: 'Parejas & complicidad',
    tagline: 'Deseo compartido con acuerdos claros y sin apuro.',
    description:
      'Espacio para parejas y personas adultas abiertas a conversar, conocerse y explorar dinámicas consensuadas desde la transparencia, el respeto mutuo y la afinidad real.',
    logoSrc: asset('/assets/subgroups/swingers.webp'),
    photoSrc: asset('/assets/editorial/swingers-editorial.webp'),
    photoAlt: 'Adultos diversos compartiendo conversación y vino en un ambiente cálido y relajado',
    surface: '#FBF3EA',
    ink: '#24211F',
    mutedInk: '#63564D',
    accent: '#D05010',
    ruleColor: 'rgba(36, 33, 31, 0.16)',
    logoBlend: 'multiply',
    moodLabel: 'Calidez · Acuerdos · Complicidad',
  },
  {
    id: 'nudismo',
    index: '02',
    title: 'Nudismo & Naturismo',
    subtitle: 'Cuerpo libre & convivencia',
    tagline: 'Habitar el cuerpo real sin juicio ni vitrina.',
    description:
      'Interés centrado en la naturalidad corporal, el respeto absoluto por los espacios y la convivencia adulta libre de presiones estéticas o miradas invasivas.',
    logoSrc: asset('/assets/subgroups/nudismo.webp'),
    photoSrc: asset('/assets/editorial/nudismo-editorial.webp'),
    photoAlt: 'Persona sentada de espalda sobre lino marfil frente a dunas soleadas y océano azul cobalto',
    surface: '#00388B',
    ink: '#FAF4E1',
    mutedInk: '#C7D6EA',
    accent: '#F06848',
    ruleColor: 'rgba(250, 244, 225, 0.24)',
    logoBlend: 'normal',
    moodLabel: 'Naturalismo · Respeto · Libertad',
  },
  {
    id: 'fetichismos',
    index: '03',
    title: 'BDSM, Shibari & Fetichismos',
    subtitle: 'Prácticas, estética & negociación',
    tagline: 'Intensidad sensorial sostenida por límites explícitos.',
    description:
      'Lugar de encuentro e intercambio informativo sobre BDSM, shibari, fetichismos y juegos sensoriales, priorizando la formación, la negociación previa y la responsabilidad.',
    logoSrc: asset('/assets/subgroups/fetichismos.webp'),
    photoSrc: asset('/assets/editorial/fetichismos-editorial.webp'),
    photoAlt: 'Seda marfil junto a guante de cuero carbón, hebilla de latón y cerámica sobre terracota',
    surface: '#BC470A',
    ink: '#FAF4E1',
    mutedInk: '#F2D8C7',
    accent: '#FAF4E1',
    ruleColor: 'rgba(250, 244, 225, 0.28)',
    logoBlend: 'normal',
    moodLabel: 'Shibari · BDSM · Negociación',
  },
  {
    id: 'voyeurismo',
    index: '04',
    title: 'Voyeurismo & Exhibicionismo',
    subtitle: 'Mirada, umbral & consentimiento',
    tagline: 'Ver y mostrarse solo cuando ambas partes eligen el límite.',
    description:
      'Exploración de la curiosidad visual, la sugerencia y la complicidad compartida bajo reglas explícitas de privacidad y consentimiento previo en todo momento.',
    logoSrc: asset('/assets/subgroups/voyeurismo.webp'),
    photoAlt: 'Composición editorial de luz, umbral y geometría para Voyeurismo y Exhibicionismo',
    surface: '#F9F2E5',
    ink: '#1A1A1A',
    mutedInk: '#5B554F',
    accent: '#1A1A1A',
    ruleColor: 'rgba(26, 26, 26, 0.16)',
    logoBlend: 'multiply',
    moodLabel: 'Umbral · Mirada · Consentimiento',
  },
  {
    id: 'exploracion',
    index: '05',
    title: 'Hedonismo & Educación Sexual',
    subtitle: 'Experiencias sensoriales & encuentros',
    tagline: 'Placer cotidiano, conversación adulta y cultura compartida.',
    description:
      'Espacio amplio para quienes buscan educación sexual, experiencias sensoriales, gastronomía, encuentros sociales y conversación honesta sobre el deseo sin dogmas.',
    logoSrc: asset('/assets/subgroups/exploracion.webp'),
    photoAlt: 'Composición editorial en carbón, coral y marfil para Hedonismo y Educación Sexual',
    surface: '#1A1A1A',
    ink: '#F0E8D8',
    mutedInk: '#B8AEA0',
    accent: '#F06848',
    ruleColor: 'rgba(240, 232, 216, 0.2)',
    logoBlend: 'lighten',
    moodLabel: 'Placer · Cultura · Encuentro social',
  },
];

export const COMMUNITY_DIMENSIONS = [
  {
    label: 'Membresía inicial gratuita',
    note: 'El ingreso se realiza mediante solicitud y revisión. No hay cobros de entrada en esta etapa.',
  },
  {
    label: 'Diversidad adulta (+18)',
    note: 'Personas solas, parejas, vínculos abiertos, identidades diversas y cuerpos reales sin molde único.',
  },
  {
    label: 'Sin garantías forzadas',
    note: 'Formar parte de THE CIRCLE no garantiza citas, pareja, contacto sexual ni acceso automático a actividades.',
  },
  {
    label: 'Participación voluntaria',
    note: 'Cada miembro decide su ritmo: conversar, informarse, asistir a encuentros sociales o proponer afinidades.',
  },
];

export const COEXISTENCE_PRINCIPLES = [
  {
    index: '01',
    title: 'Consentimiento explícito y reversible',
    text: 'El interés se conversa y se acuerda. Un sí siempre puede cambiar de opinión en cualquier momento, y un no se respeta sin pedir explicaciones.',
  },
  {
    index: '02',
    title: 'Autonomía y cero presiones',
    text: 'Ser parte de la comunidad no autoriza a nadie a insistir, invadir límites ni asumir disponibilidad sexual o afectiva de otras personas.',
  },
  {
    index: '03',
    title: 'Privacidad como principio fundamental',
    text: 'La discreción es mutua. THE CIRCLE no vende ni entrega bases de datos de sus miembros, y exige reserva absoluta sobre quienes participan.',
  },
  {
    index: '04',
    title: 'Responsabilidad compartida',
    text: 'Cualquier conducta de acoso, difusión no autorizada de información o transgresión de límites conlleva la salida de la comunidad.',
  },
];

export const WHATSAPP_NORMS = [
  {
    title: 'Acceso posterior a la admisión',
    detail: 'Los espacios oficiales de diálogo se habilitan únicamente para personas mayores de 18 años cuya solicitud de ingreso haya sido aprobada.',
  },
  {
    title: 'Normas generales de participación',
    detail: 'Conversación adulta respetuosa, ausencia de spam o autopromoción no autorizada, y respeto irrestricto por las diferencias de intereses y ritmos.',
  },
  {
    title: 'Prohibición de mensajes privados no consentidos',
    detail: 'Compartir un espacio oficial en WhatsApp no implica consentimiento para escribir por privado, enviar material íntimo ni hacer propuestas sexuales.',
  },
  {
    title: 'Reserva fuera de línea',
    detail: 'Está prohibido capturar pantallas, reenviar mensajes o divulgar nombres, teléfonos e identidades de participantes fuera de la comunidad.',
  },
];

export const EXPERIENCE_SLOTS: ExperienceSlot[] = [
  {
    id: 'slot-gastronomia',
    origin: 'partner',
    originLabel: 'Proveedor externo',
    category: 'Gastronomía & sensorial',
    title: 'Mesas privadas y experiencias sensoriales',
    summary:
      'Cuando se formalicen acuerdos con terceros, THE CIRCLE podrá difundir actividades gastronómicas y sensoriales organizadas y operadas íntegramente por proveedores externos.',
    status: 'En exploración · Sin eventos publicados',
    imageSrc: asset('/assets/editorial/exp-gastronomia.webp'),
    imageAlt: 'Mesa sensorial con vino naranja, higos, pan artesanal y velas de cera en luz cálida',
    plateBg: '#24211F',
    plateAccent: '#E86348',
  },
  {
    id: 'slot-talleres',
    origin: 'partner',
    originLabel: 'Proveedor externo',
    category: 'Formación · Shibari & BDSM',
    title: 'Talleres de técnica, cuidado y acuerdos',
    summary:
      'Espacios formativos impartidos por facilitadores independientes. THE CIRCLE difunde la oportunidad entre miembros sin atribuirse su organización ni prometer certificación externa.',
    status: 'Convocatoria de alianzas abierta',
    imageAlt: 'Lámina editorial sobre formación y talleres de terceros',
    plateBg: '#BC470A',
    plateAccent: '#FAF4E1',
  },
  {
    id: 'slot-naturalismo',
    origin: 'partner',
    originLabel: 'Proveedor externo',
    category: 'Naturalismo & bienestar',
    title: 'Espacios al aire libre y descanso',
    summary:
      'Posibles vínculos futuros con anfitriones externos compatibles con la privacidad adulta. Cada proveedor mantiene la responsabilidad directa sobre su recinto y condiciones.',
    status: 'Etapa previa · Sin reservas activas',
    imageAlt: 'Lámina editorial cobalto sobre espacios de naturalismo',
    plateBg: '#00388B',
    plateAccent: '#FAF4E1',
  },
  {
    id: 'slot-comunidad',
    origin: 'propia',
    originLabel: 'Actividad THE CIRCLE',
    category: 'Comunidad · Etapa posterior',
    title: 'Encuentros sociales propios de la comunidad',
    summary:
      'Una vez consolidada la base de miembros y el funcionamiento cotidiano, THE CIRCLE podrá convocar reuniones sociales propias pensadas desde las necesidades reales del grupo.',
    status: 'Etapa futura · En preparación',
    imageAlt: 'Lámina editorial carbón sobre futuros encuentros de THE CIRCLE',
    plateBg: '#1A1A1A',
    plateAccent: '#F06848',
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Consentimiento',
  'Sexualidad',
  'Exploración',
  'Cultura',
  'Comunidad',
  'Experiencias',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'consentimiento-base-del-placer',
    index: '01',
    category: 'Consentimiento',
    title: 'El consentimiento no es una formalidad: es la base del placer compartido.',
    excerpt:
      'Por qué conversar límites, deseos y cambios de opinión construye confianza real y vuelve más libre cualquier encuentro adulto.',
    readingTime: '5 min',
    coverBg: '#E86348',
    coverInk: '#FAF4E1',
    coverAccent: '#1A1A1A',
    coverMotif: 'rings',
    coverAlt: 'Manos adultas en contacto sereno, imagen editorial sobre acuerdos y consentimiento.',
    coverImage: asset('/assets/editorial/cultura-manos.webp'),
    intro:
      'Durante años se redujo el consentimiento a una idea burocrática, casi como un permiso frío que interrumpe el deseo. En la experiencia adulta real ocurre lo contrario: cuando las personas saben qué quieren, qué prefieren evitar y cómo comunicarlo, la tensión innecesaria desaparece y el disfrute gana profundidad.',
    sections: [
      {
        heading: 'Nombrar el deseo y el límite en el mismo idioma',
        paragraphs: [
          'En una comunidad donde conviven intereses diversos —desde encuentros sociales hasta prácticas de BDSM, swinging o naturalismo—, nadie debería tener que adivinar qué está permitido. Preguntar con naturalidad evita malentendidos y demuestra respeto por la otra persona.',
          'El consentimiento no es solo decir que sí a una propuesta amplia; también consiste en conversar ritmos, contextos, privacidad y expectativas antes de dar un paso.',
        ],
      },
      {
        heading: 'Reversible, específico y sin presión',
        paragraphs: [
          'Un acuerdo válido siempre puede revisarse. Cambiar de opinión a mitad de una conversación o de un encuentro no es una falta de palabra, sino un ejercicio básico de autonomía personal.',
          'Del mismo modo, recibir un "no" o una pausa con serenidad —sin exigir justificaciones ni hacer sentir culpable a quien lo expresa— es lo que diferencia a una comunidad madura de un espacio hostil.',
        ],
      },
      {
        heading: 'Cómo se traduce en THE CIRCLE',
        paragraphs: [
          'En nuestra comunidad, ser admitido o compartir un espacio de diálogo no equivale a consentir mensajes privados, invitaciones ni propuestas sexuales. Cada interacción requiere apertura mutua explícita.',
        ],
      },
    ],
    closingNote:
      'Texto editorial informativo de THE CIRCLE. No sustituye asesoría legal ni clínica.',
  },
  {
    slug: 'diversidad-sexualidad-adulta',
    index: '02',
    category: 'Sexualidad',
    title: 'Más allá de los prejuicios: la diversidad de la sexualidad adulta.',
    excerpt:
      'Por qué no existe una única manera válida de vivir el deseo, el cuerpo ni los vínculos entre personas adultas.',
    readingTime: '5 min',
    coverBg: '#1A1A1A',
    coverInk: '#F0E8D8',
    coverAccent: '#E86348',
    coverMotif: 'orbit',
    coverAlt: 'Personas adultas diversas reunidas en un ambiente cálido y respetuoso.',
    coverImage: asset('/assets/editorial/universe-ivory.webp'),
    intro:
      'La conversación pública sobre sexualidad suele oscilar entre dos extremos igualmente pobres: el silencio moralizante o la reducción comercial a un único estándar de cuerpo, edad y vínculo. Frente a eso, la vida adulta real es mucho más amplia y matizada.',
    sections: [
      {
        heading: 'Deseos distintos, misma dignidad',
        paragraphs: [
          'Hay quienes buscan conexión emocional profunda, quienes disfrutan explorar dinámicas en pareja o en grupo, quienes encuentran calma en el naturismo y quienes sienten curiosidad por prácticas sensoriales o estéticas específicas.',
          'Reconocer esa pluralidad no significa obligar a nadie a experimentar todo, sino aceptar que el deseo adulto tiene múltiples formas legítimas cuando existe acuerdo libre entre participantes.',
        ],
      },
      {
        heading: 'Cuerpos reales fuera de la vitrina',
        paragraphs: [
          'Buena parte de la ansiedad al conocer personas nace de compararse con modelos irreales. Una comunidad saludable no exige simetría ni juventud eterna: valora la presencia, el cuidado mutuo y la honestidad con uno mismo.',
        ],
      },
      {
        heading: 'Curiosidad sin imposiciones',
        paragraphs: [
          'En THE CIRCLE entendemos la educación y el intercambio respetuoso como herramientas para desmontar estigmas. Hablar de sexualidad con claridad permite elegir mejor y acompañar el propio ritmo.',
        ],
      },
    ],
    closingNote:
      'Contenido cultural y educativo de THE CIRCLE orientado a reflexión comunitaria.',
  },
  {
    slug: 'bdsm-curiosidad-responsabilidad',
    index: '03',
    category: 'Exploración',
    title: 'BDSM: curiosidad, comunicación y responsabilidad.',
    excerpt:
      'Una introducción clara a los conceptos esenciales, la negociación previa y el valor de la formación antes de practicar.',
    readingTime: '6 min',
    coverBg: '#BC470A',
    coverInk: '#FAF4E1',
    coverAccent: '#1A1A1A',
    coverMotif: 'grid',
    coverAlt: 'Composición editorial de seda, cuero y elementos de atadura para un artículo sobre BDSM responsable.',
    coverImage: asset('/assets/editorial/fetichismos-editorial.webp'),
    intro:
      'El interés por el BDSM —que abarca dinámicas de intercambio de poder, juegos sensoriales, ataduras como el shibari y distintas formas de exploración consensuada— suele despertar tanta curiosidad como dudas. Acercarse con seriedad empieza por entender que la estética nunca reemplaza al cuidado.',
    sections: [
      {
        heading: 'Negociación previa y palabras de seguridad',
        paragraphs: [
          'Antes de cualquier práctica, las personas involucradas acuerdan qué les interesa explorar, cuáles son sus límites duros (lo que queda completamente fuera) y qué señales usarán para pausar o detener la actividad de inmediato.',
          'Esta conversación previa no quita intensidad al encuentro; al contrario, crea el marco de confianza necesario para relajarse dentro de la dinámica.',
        ],
      },
      {
        heading: 'Formación técnica y cuidado físico',
        paragraphs: [
          'Prácticas como el shibari o el uso de elementos de impacto o sujeción requieren conocimiento anatómico básico y técnica responsable para evitar lesiones nerviosas o circulatorias.',
          'Por eso es recomendable formarse con fuentes serias, talleres presenciales responsables y práctica gradual, sin improvisar sobre la base de imágenes aisladas.',
        ],
      },
      {
        heading: 'El cuidado posterior',
        paragraphs: [
          'Después de una sesión intensa, muchas personas valoran un espacio tranquilo para hidratarse, conversar y volver gradualmente a la cotidianidad. Escuchar cómo se siente cada participante forma parte esencial de la responsabilidad.',
        ],
      },
    ],
    closingNote:
      'Artículo introductorio con fines informativos. Ante dudas físicas o de salud, consulta siempre a profesionales capacitados.',
  },
  {
    slug: 'fetichismos-y-deseos',
    index: '04',
    category: 'Cultura',
    title: 'Fetichismos y deseos: cómo hablar de lo que nos interesa sin sentirnos juzgados.',
    excerpt:
      'Claves prácticas para expresar fantasías y afinidades específicas con honestidad, tacto y respeto por los tiempos de cada persona.',
    readingTime: '5 min',
    coverBg: '#24211F',
    coverInk: '#F0E8D8',
    coverAccent: '#D05010',
    coverMotif: 'arch',
    coverAlt: 'Detalle de seda y materiales táctiles para un artículo sobre fetichismos y expresión personal.',
    coverImage: asset('/assets/editorial/cultura-seda.webp'),
    intro:
      'Muchas personas adultas pasan años guardando en silencio intereses estéticos, sensoriales o eróticos por temor al rechazo o a la burla. Sin embargo, poder nombrar aquello que nos despierta curiosidad es el primer paso para vivirlo de manera sana y compartida.',
    sections: [
      {
        heading: 'Separar fantasía de imposición',
        paragraphs: [
          'Tener un fetiche o una fantasía particular no es un defecto ni una obligación para la otra persona. Expresarlo con claridad implica aceptar de antemano que la otra parte puede sentir curiosidad, necesitar más información o simplemente no compartir ese interés.',
        ],
      },
      {
        heading: 'Elegir el momento y el contexto adecuados',
        paragraphs: [
          'No es lo mismo conversar sobre gustos en una charla relajada fuera de la cama que lanzar una exigencia en medio de un encuentro. Hablar en un contexto tranquilo permite hacer preguntas y construir acuerdos sin incomodidad.',
        ],
      },
      {
        heading: 'Respeto por la privacidad ajena',
        paragraphs: [
          'Cuando alguien confía un deseo personal, esa información le pertenece. En una comunidad adulta de confianza, escuchar sin juzgar y guardar reserva es parte elemental de la convivencia.',
        ],
      },
    ],
    closingNote:
      'Reflexión editorial de THE CIRCLE sobre comunicación adulta y respeto mutuo.',
  },
  {
    slug: 'nudismo-y-naturismo',
    index: '05',
    category: 'Experiencias',
    title: 'Nudismo y naturismo: cuerpo, libertad y convivencia.',
    excerpt:
      'Qué distingue ambas prácticas, por qué no equivalen a disponibilidad sexual y cómo funcionan las normas de respeto en cada espacio.',
    readingTime: '5 min',
    coverBg: '#00388B',
    coverInk: '#FAF4E1',
    coverAccent: '#E86348',
    coverMotif: 'horizon',
    coverAlt: 'Paisaje de dunas y océano como imagen editorial sobre nudismo y naturismo.',
    coverImage: asset('/assets/editorial/nudismo-editorial.webp'),
    intro:
      'Aunque suelen usarse como sinónimos en el lenguaje cotidiano, nudismo y naturismo tienen matices importantes. Comprenderlos ayuda a evitar confusiones y a participar con respeto en espacios donde la desnudez es sinónimo de libertad y bienestar, no de invitación sexual.',
    sections: [
      {
        heading: 'Matices entre nudismo y naturismo',
        paragraphs: [
          'El nudismo se refiere principalmente a la práctica de estar sin ropa en entornos privados o habilitados para ello. El naturismo, además, suele vincular esa desnudez con una filosofía de respeto por la naturaleza, el bienestar corporal y la igualdad social sin distinciones de vestimenta.',
        ],
      },
      {
        heading: 'Desnudez no significa consentimiento',
        paragraphs: [
          'Esta es una regla central en cualquier entorno naturista serio: que una persona esté desnuda no autoriza miradas invasivas, comentarios sobre su cuerpo, fotografías ni acercamientos sexuales.',
          'La comodidad colectiva depende de que cada participante sienta que su cuerpo es tratado con absoluta naturalidad y discreción.',
        ],
      },
      {
        heading: 'Higiene, toalla y normas del anfitrión',
        paragraphs: [
          'Cuando se asiste a espacios organizados por terceros o anfitriones externos, cada lugar define reglas concretas —como el uso obligatorio de toalla al sentarse o la prohibición total de cámaras— que deben respetarse sin excepción.',
        ],
      },
    ],
    closingNote:
      'Guía cultural general de THE CIRCLE. Consulta siempre las reglas específicas de cada espacio o proveedor.',
  },
  {
    slug: 'comunidad-adulta-sin-presion',
    index: '06',
    category: 'Comunidad',
    title: 'Conocer personas sin presión: cómo construir una comunidad adulta de confianza.',
    excerpt:
      'Por qué bajar la ansiedad del resultado inmediato permite crear vínculos más genuinos, seguros y duraderos entre adultos.',
    readingTime: '5 min',
    coverBg: '#FBF3EA',
    coverInk: '#1A1A1A',
    coverAccent: '#BC470A',
    coverMotif: 'waves',
    coverAlt: 'Adultos compartiendo una conversación social en un entorno cálido.',
    coverImage: asset('/assets/editorial/comunidad-encuentro.webp'),
    intro:
      'Gran parte de las plataformas digitales actuales están diseñadas para acelerar el descarte: perfiles rápidos, promesas implícitas de encuentro inmediato y frustración cuando las expectativas no coinciden. Construir una comunidad adulta funciona bajo una lógica distinta.',
    sections: [
      {
        heading: 'Expectativas realistas desde el primer día',
        paragraphs: [
          'Entrar a una comunidad curada no es adquirir un servicio de citas ni una garantía de acceso sexual. Es sumarse a un espacio donde las personas comparten afinidades, conversan, aprenden y, cuando hay sintonía mutua, deciden conocerse.',
        ],
      },
      {
        heading: 'El valor de los encuentros sociales previos',
        paragraphs: [
          'Compartir una mesa, una charla o un evento cultural sin la presión de que "tenga que pasar algo" permite observar cómo se comporta cada quien en la vida real: si escucha, si respeta límites y si transmite confianza.',
        ],
      },
      {
        heading: 'Cuidar el espacio entre todos',
        paragraphs: [
          'Una comunidad solo se sostiene cuando sus integrantes cuidan la privacidad ajena, respetan los procesos de admisión y entienden que el ritmo de cada persona vale tanto como el propio.',
        ],
      },
    ],
    closingNote:
      'Principios comunitarios de THE CIRCLE · Santiago de Chile.',
  },
];

export const INTEREST_OPTIONS = [
  { id: 'swingers', label: 'Swingers / Parejas' },
  { id: 'nudismo', label: 'Nudismo / Naturismo' },
  { id: 'bdsm-shibari', label: 'BDSM & Shibari' },
  { id: 'fetichismos', label: 'Fetichismos & estética' },
  { id: 'voyeurismo', label: 'Voyeurismo / Exhibicionismo' },
  { id: 'sensoriales', label: 'Experiencias sensoriales & hedonismo' },
  { id: 'educacion', label: 'Educación sexual & cultura' },
  { id: 'partners', label: 'Proveedor externo / propongo experiencia' },
];
