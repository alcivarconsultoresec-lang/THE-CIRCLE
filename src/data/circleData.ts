export interface SubgroupDimension {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  logoSrc: string;
  photoSrc: string;
  photoAlt: string;
  surface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  ruleColor: string;
  logoBlend: 'normal' | 'multiply' | 'lighten';
  moodLabel: string;
}

export interface EssayItem {
  id: string;
  category: string;
  index: string;
  title: string;
  excerpt: string;
  readingTime: string;
  imageSrc: string;
  imageAlt: string;
  accent: string;
  paragraphs: string[];
}

export interface ExperienceSlot {
  id: string;
  origin: 'partner' | 'propia';
  originLabel: string;
  category: string;
  title: string;
  summary: string;
  status: string;
  imageSrc: string;
  imageAlt: string;
}

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const BRAND_ASSETS = {
  markCoral: asset('/assets/brand/the-circle-mark-coral.png'),
  markIvory: asset('/assets/brand/the-circle-mark-ivory.png'),
  lockupPrincipal: asset('/assets/brand/lockup-principal.webp'),
  lockupSantiago: asset('/assets/brand/lockup-santiago.webp'),
  isotipoAprobado: asset('/assets/brand/isotipo-aprobado.webp'),
  isotipoCobalto: asset('/assets/brand/isotipo-cobalto.webp'),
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
    tagline: 'Deseo compartido sin máscaras ni prisa.',
    description:
      'Encuentros conversados, afinidad real y curiosidad entre parejas y personas abiertas a explorar dinámicas consensuadas desde la confianza y la calidez humana.',
    logoSrc: asset('/assets/subgroups/swingers.webp'),
    photoSrc: asset('/assets/editorial/swingers-editorial.webp'),
    photoAlt: 'Dos parejas diversas compartiendo vino natural y risas en un living cálido con paredes terracota',
    surface: '#FBF3EA',
    ink: '#24211F',
    mutedInk: '#63564D',
    accent: '#D05010',
    ruleColor: 'rgba(36, 33, 31, 0.16)',
    logoBlend: 'multiply',
    moodLabel: 'Calidez · Vínculo · Complicidad',
  },
  {
    id: 'nudismo',
    index: '02',
    title: 'Nudismo',
    subtitle: 'Naturalismo & cuerpo libre',
    tagline: 'Quitarse capas para volver a habitar la piel.',
    description:
      'Espacios de respeto absoluto donde el cuerpo real —sin filtros ni moldes— respira al sol, al agua y al encuentro cotidiano con total naturalidad.',
    logoSrc: asset('/assets/subgroups/nudismo.webp'),
    photoSrc: asset('/assets/editorial/nudismo-editorial.webp'),
    photoAlt: 'Persona sentada de espalda sobre lino marfil frente a dunas soleadas y océano azul cobalto',
    surface: '#00388B',
    ink: '#FAF4E1',
    mutedInk: '#C7D6EA',
    accent: '#F06848',
    ruleColor: 'rgba(250, 244, 225, 0.24)',
    logoBlend: 'normal',
    moodLabel: 'Luz · Costa · Libertad corporal',
  },
  {
    id: 'fetichismos',
    index: '03',
    title: 'Fetichismos',
    subtitle: 'Textura, juego & estética',
    tagline: 'El deseo también se esculpe en seda, cuero y sombra.',
    description:
      'Fantasías específicas, códigos claros y rituales sensoriales compartidos entre adultos que valoran la estética, la negociación explícita y la intensidad cuidada.',
    logoSrc: asset('/assets/subgroups/fetichismos.webp'),
    photoSrc: asset('/assets/editorial/fetichismos-editorial.webp'),
    photoAlt: 'Seda marfil draped junto a guante de cuero carbón, hebilla de latón y cerámica sobre terracota',
    surface: '#BC470A',
    ink: '#FAF4E1',
    mutedInk: '#F2D8C7',
    accent: '#FAF4E1',
    ruleColor: 'rgba(250, 244, 225, 0.28)',
    logoBlend: 'normal',
    moodLabel: 'Materia · Ritual · Intensidad',
  },
  {
    id: 'voyeurismo',
    index: '04',
    title: 'Voyeurismo',
    subtitle: 'Exhibicionismo & mirada',
    tagline: 'La tensión sutil entre ver, mostrar y elegir el límite.',
    description:
      'Curiosidad compartida alrededor del umbral, la sugerencia y la complicidad de la mirada —siempre bajo consentimiento mutuo y reglas claras.',
    logoSrc: asset('/assets/subgroups/voyeurismo.webp'),
    photoSrc: asset('/assets/editorial/voyeurismo-editorial.webp'),
    photoAlt: 'Escena arquitectónica en tonos carbón y marfil con cortinas translúcidas abiertas al atardecer',
    surface: '#F9F2E5',
    ink: '#1A1A1A',
    mutedInk: '#5B554F',
    accent: '#1A1A1A',
    ruleColor: 'rgba(26, 26, 26, 0.16)',
    logoBlend: 'multiply',
    moodLabel: 'Umbral · Sombra · Juego visual',
  },
  {
    id: 'exploracion',
    index: '05',
    title: 'Exploración',
    subtitle: 'Hedonismo & gastronomía',
    tagline: 'El placer empieza en la mesa, la conversación y la noche.',
    description:
      'Vino natural, cenas largas, cultura erótica, música y nuevas formas de conectar. La sexualidad adulta convive aquí con el buen vivir y la curiosidad sin dogmas.',
    logoSrc: asset('/assets/subgroups/exploracion.webp'),
    photoSrc: asset('/assets/editorial/hedonismo-mesa.webp'),
    photoAlt: 'Mesa íntima con vino naranja, aceitunas y pan artesanal rodeada de manos relajadas',
    surface: '#1A1A1A',
    ink: '#F0E8D8',
    mutedInk: '#B8AEA0',
    accent: '#F06848',
    ruleColor: 'rgba(240, 232, 216, 0.2)',
    logoBlend: 'lighten',
    moodLabel: 'Mesa · Noche · Hedonismo',
  },
];

export const COMMUNITY_DIMENSIONS = [
  {
    label: 'Todos los cuerpos',
    note: 'Sin cánones rígidos ni jerarquías estéticas.',
  },
  {
    label: 'Vínculos plurales',
    note: 'Solos, parejas, tríos, relaciones abiertas y vínculos queer.',
  },
  {
    label: 'Consentimiento vivo',
    note: 'Preguntar, escuchar y cambiar de idea con libertad.',
  },
  {
    label: 'Santiago & allá',
    note: 'Nacida en Santiago de Chile, abierta a quienes vibran igual.',
  },
];

export const EXPERIENCE_SLOTS: ExperienceSlot[] = [
  {
    id: 'slot-gastronomia',
    origin: 'partner',
    originLabel: 'Experiencia de partner',
    category: 'Gastronomía & vino',
    title: 'Mesas privadas y catas sensoriales',
    summary:
      'En etapa de vinculación con restaurantes, bares de vino y chefs independientes que compartan nuestro respeto por el hedonismo adulto.',
    status: 'Próximamente · Sin fechas confirmadas',
    imageSrc: asset('/assets/editorial/hedonismo-mesa.webp'),
    imageAlt: 'Detalle de vino naranja, aceitunas y pan artesanal sobre madera cálida',
  },
  {
    id: 'slot-naturalismo',
    origin: 'partner',
    originLabel: 'Experiencia de partner',
    category: 'Bienestar & costa',
    title: 'Encuentros de naturalismo y descanso',
    summary:
      'Buscamos alianzas con anfitriones de espacios al aire libre, termas y casas costeras compatibles con la privacidad y el respeto corporal.',
    status: 'Convocatoria de partners abierta',
    imageSrc: asset('/assets/editorial/costa-cobalto.webp'),
    imageAlt: 'Horizonte del Pacífico azul cobalto sobre dunas claras',
  },
  {
    id: 'slot-estetica',
    origin: 'partner',
    originLabel: 'Experiencia de partner',
    category: 'Cultura & estética',
    title: 'Talleres de tacto, foto y expresión',
    summary:
      'Espacios curados por terceros —fotógrafos, artistas y facilitadores— presentados siempre con autoría y responsabilidad de cada partner.',
    status: 'En evaluación · Sin reservas activas',
    imageSrc: asset('/assets/editorial/cultura-seda.webp'),
    imageAlt: 'Pliegues de seda marfil sobre muro terracota bajo luz cálida',
  },
  {
    id: 'slot-comunidad',
    origin: 'propia',
    originLabel: 'Actividad THE CIRCLE',
    category: 'Comunidad · Etapa futura',
    title: 'Encuentros propios de la comunidad',
    summary:
      'Una vez consolidada la base de miembros y acuerdos de convivencia, THE CIRCLE podrá organizar instancias propias diseñadas desde adentro.',
    status: 'Etapa posterior · En construcción',
    imageSrc: asset('/assets/editorial/santiago-velas.webp'),
    imageAlt: 'Velas encendidas junto a ventanal abierto hacia la cordillera al atardecer en Santiago',
  },
];

export const ESSAYS: EssayItem[] = [
  {
    id: 'consentimiento-como-deseo',
    category: 'Educación sexual',
    index: '01',
    title: 'El consentimiento como deseo, no como trámite',
    excerpt:
      'Por qué nombrar lo que queremos —y lo que no— enciende la complicidad en lugar de enfriarla.',
    readingTime: '4 min',
    imageSrc: asset('/assets/editorial/cultura-manos.webp'),
    imageAlt: 'Manos y antebrazos diversos entrelazados suavemente sobre sábanas de lino marfil',
    accent: '#E86348',
    paragraphs: [
      'Durante demasiado tiempo se habló del consentimiento como si fuera un formulario legal al pie de un momento íntimo. En la práctica adulta ocurre lo contrario: escuchar con atención y preguntar sin ansiedad multiplica el placer.',
      'En una comunidad diversa —donde conviven curiosidades de swinging, naturalismo, fetichismos o exploración social— la claridad es hospitalidad. Nadie tiene que adivinar límites ni fingir comodidad para encajar.',
      'El respeto real incluye celebrar un sí entusiasta con la misma naturalidad con que se recibe un no sin explicaciones. Cuando ambas respuestas tienen el mismo valor, el juego se vuelve verdaderamente libre.',
    ],
  },
  {
    id: 'cuerpo-sin-molde',
    category: 'Naturalismo',
    index: '02',
    title: 'Desarmar la mirada: habitar el cuerpo real',
    excerpt:
      'El alivio silencioso de compartir espacio con personas que no persiguen la simetría de una vitrina.',
    readingTime: '3 min',
    imageSrc: asset('/assets/editorial/nudismo-editorial.webp'),
    imageAlt: 'Persona descansando libremente en las dunas frente al mar cobalto',
    accent: '#00388B',
    paragraphs: [
      'La cultura visual contemporánea suele vender erotismo con un único molde corporal. Sin embargo, el deseo vivo se reconoce en las marcas, los ritmos, las risas y las diferencias reales de cada persona.',
      'El naturalismo —más allá de quitarse la ropa— propone suspender el juicio estético. Al mirar y ser visto sin armadura, el cuerpo deja de ser un examen y vuelve a ser un territorio de sensibilidad.',
      'THE CIRCLE nace precisamente para dar espacio a esa diversidad: cuerpos distintos, edades adultas plurales y maneras propias de expresar sensualidad sin pedir permiso.',
    ],
  },
  {
    id: 'mapa-sensorial',
    category: 'Hedonismo & cultura',
    index: '03',
    title: 'Del tacto a la mesa: el placer como conversación',
    excerpt:
      'El sexo no vive aislado en un cuarto oscuro; dialoga con el vino, la arquitectura, la luz y el silencio.',
    readingTime: '4 min',
    imageSrc: asset('/assets/editorial/fetichismos-editorial.webp'),
    imageAlt: 'Seda marfil, guante de cuero carbón y cerámica iluminados con sombras marcadas sobre terracota',
    accent: '#BC470A',
    paragraphs: [
      'Algunas personas reducen el hedonismo a un impulso fugaz. Nosotros lo entendemos como una atención refinada hacia lo que nos hace sentir despiertos: una textura inesperada, un buen pan partido con las manos, una charla honesta a medianoche.',
      'Por eso la comunidad no separa lo erótico de lo cultural. Una sobremesa larga puede ser tan eléctrica como una fantasía compartida, porque ambas nacen del mismo ingrediente: presencia real.',
      'Este archivo editorial crecerá junto a la comunidad con aportes sobre sexualidad, bienestar, estética, gastronomía y cuidado colectivo.',
    ],
  },
];

export const INTEREST_OPTIONS = [
  { id: 'swingers', label: 'Swingers / Parejas' },
  { id: 'nudismo', label: 'Nudismo / Naturalismo' },
  { id: 'fetichismos', label: 'Fetichismos & estética' },
  { id: 'voyeurismo', label: 'Voyeurismo / Exhibicionismo' },
  { id: 'exploracion', label: 'Exploración & hedonismo' },
  { id: 'gastronomia', label: 'Gastronomía & vino' },
  { id: 'cultura', label: 'Educación sexual & cultura' },
  { id: 'partners', label: 'Soy partner / propongo experiencia' },
];
