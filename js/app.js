/* ==========================================================================
   CLUB DUCHI — INTERACTIVE LUXURY ENGINE & REAL INVENTORY DATA
   All images, prices, schedules, and descriptions are 100% real from clubduchi.com
   ========================================================================== */

'use strict';

// 1. REAL HERO SLIDES DATA (3 slides + 3 right-rail thumbnails)
// Order of rail thumbnails: Top (index 0 -> lit on slide 2), Middle (index 1 -> lit on slide 1), Bottom (index 2 -> lit on slide 0)
const HERO_SLIDES = [
  {
    id: 0,
    tag: 'Termales Certificados · Km 9 Vía La Calera',
    captionTitle: 'Paraíso Termal',
    captionDesc:
      'Piscinas termales a 40°C, 38°C y mineromedicinal a 34°C en un complejo de 5.000 m² junto al Río Teusacá, a solo 30 minutos de Bogotá.',
    activeThumbIndex: 2 // Bottom thumbnail (Wat Arun equivalent -> Termales Duchi)
  },
  {
    id: 1,
    tag: 'Reserva Forestal · Noches & Escapadas',
    captionTitle: 'Glamping & Hotel Spa',
    captionDesc:
      'Glampings piramidales con calefacción, habitaciones campestres privadas, circuito termal nocturno y gastronomía gourmet.',
    activeThumbIndex: 1 // Middle thumbnail (Glamping piramidal)
  },
  {
    id: 2,
    tag: 'Hidroterapia · Masajes & Río Parrilla',
    captionTitle: 'Bienestar Integral',
    captionDesc:
      'Autoexfoliación en sales marinas, baño turco de eucalipto, sauna herbal, jacuzzi romano, piedras volcánicas y parrillada junto al río.',
    activeThumbIndex: 0 // Top thumbnail (Jacuzzi / Spa Pareja)
  }
];

// 2. REAL CLUB DUCHI PLANS & PRICES (100% Exact from https://clubduchi.com/planes/ HTML)
const DUCHI_PLANS = [
  // --- PROMOS ---
  {
    id: 'spa-pareja',
    category: 'promos',
    categoryLabel: 'Promo · x 2 Personas',
    name: 'Spa pareja',
    area: '3 horas · Sábados y domingos',
    priceFormatted: '$499.000',
    priceUnit: '/ 2 personas',
    duration: '3 horas',
    schedule: 'Sábados y domingos',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/07/hotel-spa.png',
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp'
    ],
    description:
      'Una experiencia de bienestar ligera pero completa. Este recorrido combina el poder restaurador del calor y las aguas termales alimentadas por manantiales termales alternando en piscina mineral para bajar temperatura corporal.',
    inclusions: [
      'Piscina termal y piscina mineral para contraste térmico',
      'Autoexfoliación con sales marinas',
      'Baño turco con eucalipto, sauna herbal y jacuzzi romano',
      'Masaje relajante en pareja',
      'Duración total: 3 horas (sábados y domingos)',
      'Tarifa oficial para 2 personas'
    ],
    amenities: ['Termales 40°C', 'Sauna & Turco', 'Jacuzzi Romano', 'Masaje Pareja', '3 Horas', 'Km 9 La Calera']
  },
  {
    id: 'spa-gastronomia',
    category: 'promos',
    categoryLabel: 'Promo · x 2 Personas',
    name: 'Spa & gastronomía',
    area: '3 horas · Sábados y domingos',
    priceFormatted: '$570.000',
    priceUnit: '/ 2 personas',
    duration: '3 horas',
    schedule: 'Sábados y domingos',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/07/hotel-spa.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/07/hotel-spa.png',
      'https://clubduchi.com/wp-content/uploads/2025/10/Miniatura-termales2-Club-Duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp'
    ],
    description:
      'Vive una experiencia de relajación profunda. Renueva tu piel con el circuito hídrico, disfruta de aguas termales compartidas alternando en piscina mineral y complementa la jornada con nuestra gastronomía gourmet.',
    inclusions: [
      'Circuito hídrico de renovación de piel y aguas termales compartidas',
      'Alternancia en piscina mineral para bajar temperatura corporal',
      'Experiencia gastronómica incluida para 2 personas',
      'Zonas húmedas y relajación en pareja',
      'Duración: 3 horas (sábados y domingos)',
      'Tarifa oficial para 2 personas'
    ],
    amenities: ['Circuito Hídrico', 'Gastronomía Incl.', 'Termales & Mineral', 'Parejas x 2', '3 Horas', 'Km 9 La Calera']
  },
  {
    id: 'spa-nocturno',
    category: 'promos',
    categoryLabel: 'Promo Nocturna',
    name: 'Spa nocturno',
    area: '2 horas · Sábados y domingos',
    priceFormatted: '$370.000',
    priceUnit: '/ plan',
    duration: '2 horas',
    schedule: 'Sábados y domingos (Nocturno)',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2026/01/spa-nocturno.jpg',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2026/01/spa-nocturno.jpg',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2026/01/spa-nocturno.jpg',
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp'
    ],
    description:
      'Diseñado para quienes no disponen de tiempo durante el día. Disfruta de termales, espacios de calor, jacuzzi y un masaje que libera tensiones, ideal para cerrar la jornada y renovar cuerpo y mente.',
    inclusions: [
      'Acceso nocturno a piscinas termales y espacios de calor',
      'Sesión de jacuzzi bajo el ambiente nocturno de montaña',
      'Masaje liberador de tensiones',
      'Ideal para cerrar la jornada renovando cuerpo y mente',
      'Duración: 2 horas (sábados y domingos)',
      'Tarifa oficial vigente en clubduchi.com/planes'
    ],
    amenities: ['Termales Nocturnos', 'Espacios de Calor', 'Jacuzzi', 'Masaje', '2 Horas', 'Sáb y Dom']
  },
  // --- HOSPEDAJE Y ESCAPADAS POR HORAS ---
  {
    id: 'hospedaje-glamping-spa',
    category: 'hospedaje',
    categoryLabel: 'Hospedaje · x 2 Personas',
    name: 'Hospedaje en Glamping & Spa',
    area: '20 horas · De jueves a domingos',
    priceFormatted: '$800.000',
    priceUnit: '/ 2 personas',
    duration: '20 horas (Check-in 3:30 p.m. a 12:00 p.m.)',
    schedule: 'De jueves a domingos',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/09/portada-glamping-duchi.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/09/portada-glamping-duchi.png',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/09/portada-glamping-duchi.png',
      'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp'
    ],
    description:
      'Hospédate en un glamping tipo pirámide con calefacción, diseño acogedor y desconexión total en medio de una reserva forestal. Baños compartidos dentro del club. Check-in de 3:30 p.m. a 12:00 p.m.',
    inclusions: [
      'Glamping tipo pirámide con calefacción en reserva forestal',
      'Piscina termal y alternancia en piscina mineral',
      'Circuito de Spa y masaje relajante para 2 personas',
      'Alimentación gourmet + desayuno incluidos',
      'Check-in de 3:30 p.m. a 12:00 p.m. (20 horas)',
      'Baños compartidos dentro del club'
    ],
    amenities: ['Glamping Piramidal', 'Calefacción', 'Termales & Spa', '20 Horas', 'Jueves a Dom', 'x 2 Personas']
  },
  {
    id: 'hospedaje-habitacion-spa',
    category: 'hospedaje',
    categoryLabel: 'Hospedaje · x 2 Personas',
    name: 'Hospedaje en Habitación & Spa',
    area: '20 horas · De jueves a domingos',
    priceFormatted: '$850.000',
    priceUnit: '/ 2 personas',
    duration: '20 horas (Check-in 3:30 p.m. a 12:00 p.m.)',
    schedule: 'De jueves a domingos',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/09/portada-habitacion-Duchi.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/09/portada-habitacion-Duchi.png',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/09/portada-habitacion-Duchi.png',
      'https://clubduchi.com/wp-content/uploads/2025/09/pasadia-habitacion-termales.png',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp'
    ],
    description:
      'Disfruta una estadía que combina comodidad, bienestar y diversión en un entorno natural. Incluye habitación privada con TV, baño propio y calefacción. Check-in disponible de 3:30 p.m. a 12:00 p.m.',
    inclusions: [
      'Habitación privada con TV, baño propio y calefacción',
      'Piscina termal y alternancia en piscina mineral',
      'Circuito de Spa y masaje relajante para 2 personas',
      'Alimentación gourmet + desayuno incluidos',
      'Check-in de 3:30 p.m. a 12:00 p.m. (20 horas)',
      'Tarifa oficial para 2 personas'
    ],
    amenities: ['Baño Propio', 'TV & Calefacción', 'Termales & Spa', '20 Horas', 'Jueves a Dom', 'x 2 Personas']
  },
  {
    id: 'escapada-habitacion-termales',
    category: 'hospedaje',
    categoryLabel: 'Escapada por Horas · x 2',
    name: 'Escapada en Habitación & Termales',
    area: '6 horas · Jueves, viernes y domingos',
    priceFormatted: '$550.000',
    priceUnit: '/ 2 personas',
    duration: '6 horas',
    schedule: 'Jueves, viernes y domingos',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/09/portada-escapada.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/09/pasadia-habitacion-termales.png',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/09/pasadia-habitacion-termales.png',
      'https://clubduchi.com/wp-content/uploads/2025/09/portada-escapada.png',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp'
    ],
    description:
      'Disfruta junto a tu pareja de un refugio íntimo en habitación privada con baño y calefacción. Combina termales, confort y tranquilidad en 6 horas de conexión profunda, rodeados de naturaleza.',
    inclusions: [
      'Habitación privada con baño privado y calefacción (6 horas)',
      'Piscina termal y piscina mineral durante 2 horas',
      'Almuerzo premium incluido para 2 personas',
      'Masaje relajante para parejas',
      'Ideal para renovarse sin salir de la ciudad',
      'Disponible jueves, viernes y domingos'
    ],
    amenities: ['Habitación 6 Horas', 'Termales 2 Horas', 'Almuerzo Premium', 'Baño Privado', 'Calefacción', 'x 2 Personas']
  },
  // --- PLANES SPA ---
  {
    id: 'spa-diamante',
    category: 'spa',
    categoryLabel: 'Planes Spa · Premium',
    name: 'Spa diamante',
    area: '4h 30m · Sábados y domingos',
    priceFormatted: '$1.290.000',
    priceUnit: '/ 2 personas',
    duration: '4 horas y 30 minutos',
    schedule: 'Sábados y domingos',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2026/01/Mesa-de-trabajo-1.jpg',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png',
      'https://clubduchi.com/wp-content/uploads/2025/09/hidroterapia-1.png'
    ],
    description:
      'Nuestro plan spa más exclusivo. Incluye piscina termal alimentada por manantiales termales alternando en piscina mineral durante 50 minutos, zonas húmedas privadas y masaje de lujo.',
    inclusions: [
      'Piscina termal y piscina mineral durante 50 minutos',
      'Baño turco privado y sauna herbal privado',
      'Jacuzzi romano de hidromasaje (50 minutos)',
      'Masaje con piedras calientes y aceite esencial de chocolate',
      'Duración total: 4 horas y 30 minutos',
      'Disponible sábados y domingos'
    ],
    amenities: ['Turco Privado', 'Sauna Privado', 'Termales 50 min', 'Jacuzzi 50 min', 'Piedras Calientes', '4h 30m']
  },
  {
    id: 'termales-parrillada-rio',
    category: 'termales',
    categoryLabel: 'Planes Termales',
    name: '2h Termales + parrillada en Rio Parrilla',
    area: '2 horas · Jue, Vie, Dom y Lun no festivos',
    priceFormatted: '$255.000',
    priceUnit: '/ plan',
    duration: '2 horas',
    schedule: 'Jueves, viernes, Domingo y Lunes no festivos',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/10/Miniatura-termales2-Club-Duchi.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/07/Portada-termales-club_duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp',
      'https://clubduchi.com/wp-content/uploads/2025/05/Miniatura-termales-Club-Duchi.png'
    ],
    description:
      'Regálate unas horas para desconectar, sin importar si es de día o de noche. Una experiencia corta pero poderosa que combina 2 horas de acceso a termales con una parrillada campestre a orillas del río.',
    inclusions: [
      '2 horas de acceso a aguas termales puras y alcalinas',
      'Parrillada campestre en restaurante Rio Parrilla',
      'Aguas energéticas ricas en calcio y magnesio',
      'Entorno natural junto al Río Teusacá',
      'Disponible jueves, viernes, domingo y lunes no festivos',
      'Tarifa oficial vigente en clubduchi.com/planes'
    ],
    amenities: ['2 Horas Termales', 'Rio Parrilla', 'Aguas Alcalinas', 'Junto al Río', 'Zonas Verdes', 'Km 9 La Calera']
  },
  // --- RESTO DE PLANES OFICIALES DE /PLANES/ (Se ven al filtrar o pulsar "See All (15 Planes)") ---
  {
    id: 'spa-terapeutico',
    category: 'spa',
    categoryLabel: 'Planes Spa',
    name: 'Spa terapéutico',
    area: '4 horas · Sábados y domingos',
    priceFormatted: '$1.050.000',
    priceUnit: '/ 2 personas',
    duration: '4 horas',
    schedule: 'Sábados y domingos',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/09/hidroterapia-1.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/09/hidroterapia-1.png',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/09/hidroterapia-1.png',
      'https://clubduchi.com/wp-content/uploads/2025/05/miniatura4-home-club-duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/05/miniatura5-home-club-duchi.webp'
    ],
    description:
      'Circuito terapéutico integral de 4 horas con piscina termal, piscina mineral para contraste térmico, alineación física (Alfabiotismo), camilla Ceragem, zonas húmedas y masaje relajante.',
    inclusions: [
      'Piscina termal y alternancia en piscina mineral',
      'Sesión de Alfabiotismo y camilla térmica Ceragem',
      'Baño turco, sauna herbal y jacuzzi romano',
      'Masaje relajante con aceites esenciales',
      'Duración total: 4 horas (sábados y domingos)',
      'Tarifa oficial vigente en clubduchi.com/planes'
    ],
    amenities: ['Alfabiotismo', 'Camilla Ceragem', 'Piscina Termal', 'Sauna & Turco', '4 Horas', 'Sáb y Dom']
  },
  {
    id: 'spa-cumpleanos-aniversario',
    category: 'spa',
    categoryLabel: 'Planes Spa',
    name: 'Spa cumpleaños o aniversario',
    area: '4 horas · Sábados y domingos',
    priceFormatted: '$690.000',
    priceUnit: '/ 2 personas',
    duration: '4 horas',
    schedule: 'Sábados y domingos',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/05/Portada-Planes-Club-Duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/07/hotel-spa.png',
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-jacuzzy-Club-Duchi-1-2.png'
    ],
    description:
      'Celebra tu cumpleaños o aniversario con una experiencia de spa romántica: un momento para compartir, relajarse juntos y convertir tu día especial en un recuerdo inolvidable.',
    inclusions: [
      'Piscina termal y alternancia en piscina mineral',
      'Autoexfoliación en sales marinas',
      'Baño turco con eucalipto, sauna herbal y jacuzzi',
      'Masaje relajante con aceites esenciales',
      'Duración total: 4 horas (sábados y domingos)',
      'Tarifa oficial vigente en clubduchi.com/planes'
    ],
    amenities: ['Especial Parejas', '4 Horas Circuito', 'Termales & Mineral', 'Sauna & Turco', 'Masaje Aceites', 'Sáb y Dom']
  },
  {
    id: 'termales-almuerzo',
    category: 'termales',
    categoryLabel: 'Planes Termales',
    name: '2h Termales + almuerzo',
    area: '2 horas · Jueves a Domingo y Lunes festivos',
    priceFormatted: '$115.000',
    priceUnit: '/ persona',
    duration: '2 horas',
    schedule: 'Jueves a Domingo, Lunes festivos',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/07/Portada-termales-club_duchi.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/07/Portada-termales-club_duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp',
      'https://clubduchi.com/wp-content/uploads/2025/05/Miniatura-termales-Club-Duchi.png'
    ],
    description:
      'Regálate unas horas para desconectar, sin importar si es de día o de noche. Una experiencia corta pero poderosa que te envuelve en calma, bienestar y placer natural con 2 horas de acceso a termales y almuerzo o cena.',
    inclusions: [
      '2 horas de acceso a aguas termales puras y alcalinas',
      'Almuerzo o cena gourmet incluido',
      'Aguas energéticas directamente desde la tierra',
      'Disponible jueves a domingo y lunes festivos',
      'Sin bebidas incluidas',
      'Tarifa oficial por persona en clubduchi.com/planes'
    ],
    amenities: ['Termales 2 Horas', 'Almuerzo o Cena', 'Pirámide Energética', 'Individual/Grupal', 'Jue a Dom', 'Festivos']
  },
  {
    id: 'termales-snack',
    category: 'termales',
    categoryLabel: 'Planes Termales',
    name: '2h Termales + Snack',
    area: '2 horas · Jueves a Domingo y Lunes no festivos',
    priceFormatted: '$105.000',
    priceUnit: '/ persona',
    duration: '2 horas',
    schedule: 'Jueves a Domingo y Lunes no festivos',
    rating: '4,7',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/10/termales-snack.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/10/termales-snack.webp',
      'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp'
    ],
    description:
      'Regálate unas horas para desconectar, sin importar si es de día o de noche. Incluye 2 horas de acceso a aguas termales puras y opciones de snack a elección sujetas a disponibilidad.',
    inclusions: [
      '2 horas de acceso a piscinas termales y mineromedicinales',
      'Snack incluido (opciones a elección sujetas a disponibilidad)',
      'Aguas alcalinas ricas en calcio y magnesio',
      'Acceso a senderos y zonas verdes del club',
      'Disponible jueves a domingo y lunes no festivos',
      'Tarifa oficial vigente en clubduchi.com/planes: $105.000'
    ],
    amenities: ['2 Horas Termales', 'Snack a Elección', 'Aguas Alcalinas', 'Zonas Verdes', 'Jue a Lun', 'Km 9 La Calera']
  },
  // --- PLANES DE FIN DE AÑO ---
  {
    id: 'fin-de-ano-termales-cena-fiesta',
    category: 'fin-de-ano',
    categoryLabel: 'Fin de Año · x 2 Personas',
    name: 'Termales, Cena y Fiesta de Fin de Año',
    area: '7 horas · 31 Diciembre · La Calera',
    priceFormatted: '$600.000',
    priceUnit: '/ 2 personas',
    duration: '7 horas',
    schedule: '31 de Diciembre',
    rating: '4,9',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/05/Banner-eventos-Club-Duchi.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Banner-eventos-Club-Duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-eventos-Club-Duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/12/cena-de-fin-de-ano.png',
      'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg'
    ],
    description:
      'Un plan exclusivo donde la música, la gastronomía y los rituales de fin de año se unen para que recibas el nuevo año con la mejor energía en las aguas termales de La Calera.',
    inclusions: [
      'Acceso a piscina termal y piscina mineral',
      'Cena y Fiesta de Fin de Año en Club Duchi (7 horas)',
      '1 copa de vino espumoso por persona para el brindis',
      'Música en vivo y rituales de Año Nuevo',
      'Fecha: 31 de diciembre',
      'Tarifa oficial para 2 personas en clubduchi.com/planes'
    ],
    amenities: ['31 Diciembre', 'Termales Incl.', 'Cena & Fiesta', 'Vino Espumoso', '7 Horas', 'x 2 Personas']
  },
  {
    id: 'fin-de-ano-cena-fiesta',
    category: 'fin-de-ano',
    categoryLabel: 'Fin de Año · x 2 Personas',
    name: 'Cena y Fiesta de Fin de Año en La Calera',
    area: '7 horas · 31 Diciembre',
    priceFormatted: '$490.000',
    priceUnit: '/ 2 personas',
    duration: '7 horas',
    schedule: '31 de Diciembre',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/12/cena-de-fin-de-ano.png',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2025/05/Banner-eventos-Club-Duchi.webp',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/12/cena-de-fin-de-ano.png',
      'https://clubduchi.com/wp-content/uploads/2025/05/Banner-eventos-Club-Duchi.webp',
      'https://clubduchi.com/wp-content/uploads/2025/05/Miniatura-eventos-Club-Duchi.webp'
    ],
    description:
      'Celebra la noche del 31 de diciembre en La Calera con una cena especial de gala, música en vivo, fiesta de fin de año y copa de vino espumoso para el brindis de medianoche.',
    inclusions: [
      'Cena especial y Fiesta de Fin de Año (7 horas)',
      '1 copa de vino espumoso por persona',
      'Música en vivo y ambiente festivo en montaña',
      'Fecha: 31 de diciembre',
      'Tarifa oficial para 2 personas: $490.000',
      'Reserva directa con asesoras de Club Duchi'
    ],
    amenities: ['31 Diciembre', 'Cena de Gala', 'Fiesta en Vivo', 'Vino Espumoso', '7 Horas', 'x 2 Personas']
  },
  {
    id: 'fin-de-ano-termales-almuerzo',
    category: 'fin-de-ano',
    categoryLabel: 'Fin de Año · x 1 Persona',
    name: 'Termales y Almuerzo de Fin de Año',
    area: '2 horas · 31 Diciembre · La Calera',
    priceFormatted: '$100.000',
    priceUnit: '/ 1 persona',
    duration: '2 horas',
    schedule: '31 de Diciembre',
    rating: '4,8',
    reviewsCount: 1665,
    photo: 'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp',
    photoHiRes: 'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg',
    thumbs: [
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-2.webp',
      'https://clubduchi.com/wp-content/uploads/2025/11/termales-duchi-3.webp',
      'https://clubduchi.com/wp-content/uploads/2024/10/gampling-termales6.jpg'
    ],
    description:
      'Despide el año con termales, almuerzo o cena y un momento de conexión en la pirámide energética de Club Duchi en La Calera.',
    inclusions: [
      'Piscina termal y alternancia en piscina mineral (2 horas)',
      'Almuerzo o cena especial de Fin de Año',
      'Momento de conexión en la pirámide energética',
      'Tarifa oficial por 1 persona: $100.000',
      'Disponible en clubduchi.com/planes',
      'Reserva previa recomendada'
    ],
    amenities: ['Termales 2 Horas', 'Almuerzo o Cena', 'Pirámide Energética', 'x 1 Persona', 'Fin de Año', 'Km 9 La Calera']
  }
];

// 3. REAL 14 GALLERY PHOTOS FROM CLUBDUCHI.COM (Categorized for Filter + Lightbox)
const DUCHI_GALLERY = [
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-1.png', cat: 'termales', caption: 'Piscinas termales y entorno natural en Club Duchi La Calera' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-2.png', cat: 'spa', caption: 'Circuito de spa y zonas de relajación en pareja' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-3.png', cat: 'termales', caption: 'Aguas termales certificadas a solo 30 minutos de Bogotá' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-4.png', cat: 'spa', caption: 'Espacios húmedos, sauna herbal y baño turco de eucalipto' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-5.png', cat: 'hospedaje', caption: 'Alojamiento campestre y descanso rodeado de montaña' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-6.png', cat: 'gastronomia', caption: 'Gastronomía gourmet y espacios junto al Río Teusacá' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-7.png', cat: 'spa', caption: 'Masajes relajantes y terapias de bienestar integral' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-8.png', cat: 'termales', caption: 'Aguas alcalinas y mineromedicinales en La Calera' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-9.png', cat: 'hospedaje', caption: 'Reserva forestal y senderos ecológicos de Club Duchi' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-10.png', cat: 'gastronomia', caption: 'Restaurante campestre y parrilladas en Río Parrilla' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-11.png', cat: 'termales', caption: 'Piscina termal bajo la pirámide energética' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-12.png', cat: 'hospedaje', caption: 'Glampings piramidales y habitaciones privadas' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-13.png', cat: 'spa', caption: 'Hidroterapia, jacuzzi romano y renovación corporal' },
  { url: 'https://clubduchi.com/wp-content/uploads/2025/05/Club-Duchi-Galeria-14.png', cat: 'gastronomia', caption: 'Experiencias, eventos y celebraciones en Club Duchi' }
];

// Helper to parse COP string like "$499.000" -> 499000
function parseCop(str) {
  return parseInt(String(str).replace(/[^0-9]/g, ''), 10) || 0;
}

function formatCop(num) {
  return '$' + Number(num || 0).toLocaleString('es-CO');
}

// ==========================================================================
// APPLICATION STATE
// ==========================================================================
function loadSavedFavorites() {
  try {
    const raw = localStorage.getItem('duchi_favorites');
    if (raw) return new Set(JSON.parse(raw));
  } catch (e) {}
  return new Set(['spa-pareja', 'hospedaje-glamping-spa']);
}

const state = {
  currentSlide: 0,
  isWiping: false,
  slideTimer: null,
  kenBurnsStart: performance.now(),
  pointerX: 0,
  pointerY: 0,
  activeFilter: 'featured',
  searchQuery: '',
  priceRange: 'all',
  onlyFavorites: false,
  likedIds: loadSavedFavorites(),
  compareIds: [],
  cart: [],
  activeGalleryFilter: 'all',
  lightboxIndex: 0,
  // Search & Booking state
  selectedDestLabel: 'Km 9 Vía La Calera',
  selectedCategoryFilter: 'featured',
  checkInDate: new Date(2026, 11, 22),
  checkOutDate: new Date(2026, 11, 27),
  pickingCheckOut: false,
  calYear: 2026,
  calMonth: 11,
  adults: 2,
  children: 0,
  activePlan: null
};

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];
const MONTHS_SHORT_ES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
];

function formatShortDate(date) {
  if (!date) return 'Agregar fecha';
  return `${date.getDate()} ${MONTHS_SHORT_ES[date.getMonth()]} ${date.getFullYear()}`;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.search.includes('rec')) {
    document.body.classList.add('rec-mode');
  }

  initCustomCursor();
  initNavigation();
  initHeroSlidesAndRail();
  initScrollChoreography();
  initSearchBar();
  renderPlansGrid();
  renderGallery();
  initFaqAccordion();
  initDetailOverlay();
  initFloatingWhatsApp();

  // Intro sequence after 250ms
  setTimeout(() => {
    document.body.classList.add('is-loaded');
  }, 250);

  setTimeout(() => {
    const connector = document.getElementById('railConnector');
    const caption = document.getElementById('railCaption');
    if (connector) connector.classList.add('is-visible');
    if (caption) caption.classList.add('is-visible');
  }, 900);
});

// ==========================================================================
// 2. CUSTOM CURSOR (Spring-Interpolated Lerp + Auto-Sleep at 0% Idle CPU)
// ==========================================================================
function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let targetX = -100;
  let targetY = -100;
  let curX = -100;
  let curY = -100;
  let curScale = 1;
  let isHover = false;
  let isPressed = false;
  let rafId = null;

  function tickCursor() {
    const targetScale = isPressed ? 1.62 : isHover ? 1.42 : 1;
    curX += (targetX - curX) * 0.24;
    curY += (targetY - curY) * 0.24;
    curScale += (targetScale - curScale) * 0.22;

    cursor.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(3)})`;

    const settled =
      Math.abs(targetX - curX) < 0.15 &&
      Math.abs(targetY - curY) < 0.15 &&
      Math.abs(targetScale - curScale) < 0.005;

    if (!settled) {
      rafId = requestAnimationFrame(tickCursor);
    } else {
      rafId = null;
    }
  }

  function wakeCursor() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tickCursor);
    }
  }

  window.addEventListener(
    'mousemove',
    (e) => {
      if (curX < -50) {
        curX = e.clientX;
        curY = e.clientY;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      wakeCursor();
    },
    { passive: true }
  );

  window.addEventListener('mousedown', () => {
    isPressed = true;
    cursor.classList.add('is-pressed');
    wakeCursor();
  });

  window.addEventListener('mouseup', () => {
    isPressed = false;
    cursor.classList.remove('is-pressed');
    wakeCursor();
  });

  document.addEventListener('mouseover', (e) => {
    const clickable = Boolean(
      e.target.closest(
        'a, button, .stay-card, .rail-thumb, .search-field, .gallery-item, .faq-question, [role="button"]'
      )
    );
    if (clickable !== isHover) {
      isHover = clickable;
      cursor.classList.toggle('is-hover', isHover);
      wakeCursor();
    }
  });
}

// ==========================================================================
// 3. NAVIGATION BAR
// ==========================================================================
function initNavigation() {
  const nav = document.getElementById('siteNav');
  const homeLogo = document.getElementById('navHomeLogo');

  function checkNavScroll() {
    const detailOpen = document.getElementById('detailOverlay')?.classList.contains('is-open');
    if (detailOpen || window.scrollY > window.innerHeight * 0.3) {
      nav.classList.add('is-solid');
    } else {
      nav.classList.remove('is-solid');
    }
  }

  window.addEventListener('scroll', checkNavScroll, { passive: true });
  window.updateNavSolidState = checkNavScroll;

  if (homeLogo) {
    homeLogo.addEventListener('click', (e) => {
      const detailOverlay = document.getElementById('detailOverlay');
      if (detailOverlay && detailOverlay.classList.contains('is-open')) {
        e.preventDefault();
        closeDetailPage();
      }
    });
  }
}

// ==========================================================================
// 4. HERO SLIDES, RIGHT RAIL & MISTY RIGHT-TO-LEFT WIPE
// ==========================================================================
function initHeroSlidesAndRail() {
  const thumbs = Array.from(document.querySelectorAll('.rail-thumb'));

  // Stagger title words on load
  document.querySelectorAll('.hero-slide').forEach((slide) => {
    const words = slide.querySelectorAll('.word-inner');
    words.forEach((w, idx) => {
      w.style.transitionDelay = `${idx * 90}ms`;
    });
  });

  // Stagger thumbnails on load (140ms from .35s)
  thumbs.forEach((thumb, idx) => {
    thumb.style.transitionDelay = `${350 + idx * 140}ms`;
    setTimeout(() => {
      thumb.style.transitionDelay = '0ms';
    }, 1400);

    thumb.addEventListener('click', () => {
      const targetSlide = parseInt(thumb.dataset.slide, 10);
      if (!isNaN(targetSlide) && targetSlide !== state.currentSlide && !state.isWiping) {
        triggerSlideWipe(targetSlide);
      }
    });
  });

  layoutHeroRail();
  window.addEventListener('resize', layoutHeroRail);

  startAutoSlideTimer();
}

function startAutoSlideTimer() {
  clearInterval(state.slideTimer);
  state.slideTimer = setInterval(() => {
    if (!state.isWiping && window.scrollY < window.innerHeight * 0.85) {
      const next = (state.currentSlide + 1) % HERO_SLIDES.length;
      triggerSlideWipe(next);
    }
  }, 5200);
}

function layoutHeroRail() {
  const hero = document.getElementById('heroSection');
  if (!hero) return;

  const vw = window.innerWidth;
  const vh = hero.offsetHeight;
  const isMobile = vw <= 640;

  const centerX = isMobile ? vw - 46 : vw * 0.86;
  // On mobile, keep thumbnails compact & high so they never collide with the 2x2 search bar
  const startY = isMobile ? 124 : 114 + Math.max(165, vh * 0.22);

  const activeSize = isMobile ? 64 : Math.min(168, Math.max(88, vw * 0.1));
  const inactiveSize = isMobile ? 38 : Math.min(82, Math.max(44, vw * 0.048));
  const gap = isMobile ? 8 : Math.max(10, vw * 0.009);

  const slideData = HERO_SLIDES[state.currentSlide];
  const activeThumbIndex = slideData.activeThumbIndex;

  const thumbs = Array.from(document.querySelectorAll('.rail-thumb'));
  let currentTop = startY;
  let activeCenterY = startY;

  thumbs.forEach((thumb, idx) => {
    const isActive = idx === activeThumbIndex;
    const size = isActive ? activeSize : inactiveSize;
    const centerY = currentTop + size / 2;

    thumb.style.width = `${size}px`;
    thumb.style.height = `${size}px`;
    thumb.style.left = `${centerX}px`;
    thumb.style.top = `${centerY}px`;
    thumb.classList.toggle('is-active', isActive);

    if (isActive) {
      activeCenterY = centerY;
    }

    currentTop += size + gap;
  });

  // Position concentric rings around the active thumbnail
  const ringInner = document.getElementById('railRingInner');
  const ringOuter = document.getElementById('railRingOuter');
  const innerDiameter = activeSize + vw * 0.09;
  const outerDiameter = activeSize + vw * 0.19;

  if (ringInner) {
    ringInner.style.width = `${innerDiameter}px`;
    ringInner.style.height = `${innerDiameter}px`;
    ringInner.style.left = `${centerX}px`;
    ringInner.style.top = `${activeCenterY}px`;
  }

  if (ringOuter) {
    ringOuter.style.width = `${outerDiameter}px`;
    ringOuter.style.height = `${outerDiameter}px`;
    ringOuter.style.left = `${centerX}px`;
    ringOuter.style.top = `${activeCenterY}px`;
  }

  // Position connector line & caption block
  const connector = document.getElementById('railConnector');
  const caption = document.getElementById('railCaption');
  const connectorWidth = Math.max(38, vw * 0.042);
  const connectorGap = vw * 0.008;
  const connectorRightEdge = centerX - activeSize / 2 - connectorGap;
  const connectorLeftEdge = connectorRightEdge - connectorWidth;

  if (connector) {
    connector.style.width = `${connectorWidth}px`;
    connector.style.left = `${connectorLeftEdge}px`;
    connector.style.top = `${activeCenterY}px`;
  }

  if (caption) {
    const captionRightOffset = vw - connectorLeftEdge + 18;
    caption.style.right = `${captionRightOffset}px`;
    caption.style.top = `${activeCenterY}px`;
  }
}

function triggerSlideWipe(nextIndex) {
  if (state.isWiping || nextIndex === state.currentSlide) return;
  state.isWiping = true;
  clearInterval(state.slideTimer);

  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const outgoingSlide = slides[state.currentSlide];
  const incomingSlide = slides[nextIndex];
  const outgoingPhoto = outgoingSlide.querySelector('.slide-photo');
  const incomingPhoto = incomingSlide.querySelector('.slide-photo');
  const mistBand = document.getElementById('wipeMistBand');
  const connector = document.getElementById('railConnector');
  const caption = document.getElementById('railCaption');

  // Update state & relayout rail immediately
  state.currentSlide = nextIndex;
  layoutHeroRail();

  // Hide connector and caption during wipe
  if (connector) connector.classList.remove('is-visible');
  if (caption) caption.classList.remove('is-visible');

  // After 580ms update caption text and reveal back
  setTimeout(() => {
    const slideInfo = HERO_SLIDES[nextIndex];
    const tagEl = document.getElementById('railCaptionTag');
    const titleEl = document.getElementById('railCaptionTitle');
    const descEl = document.getElementById('railCaptionDesc');
    if (tagEl) tagEl.textContent = slideInfo.tag;
    if (titleEl) titleEl.textContent = slideInfo.captionTitle;
    if (descEl) descEl.textContent = slideInfo.captionDesc;

    if (connector) connector.classList.add('is-visible');
    if (caption) caption.classList.add('is-visible');
  }, 580);

  outgoingSlide.classList.remove('is-active');
  outgoingSlide.classList.add('is-outgoing');
  incomingSlide.classList.add('is-incoming');

  const duration = 1150; // Smooth 60fps GPU wipe
  const startTime = performance.now();
  const vw = window.innerWidth;

  function step(now) {
    const rawT = Math.min(1, (now - startTime) / duration);
    const p = easeInOutCubic(rawT);

    // GPU-composited right-to-left clip-path reveal (Zero alpha-mask re-rasterization!)
    const leftInset = Math.max(0, (1 - p) * 100);
    incomingSlide.style.clipPath = `inset(0 0 0 ${leftInset.toFixed(2)}%)`;

    // Incoming photo settles cleanly via pure GPU transform
    const inScale = 1.1 - 0.07 * p;
    const inShiftX = 1.6 * (1 - p);
    incomingPhoto.style.transform = `scale(${inScale.toFixed(4)}) translate3d(${inShiftX.toFixed(3)}%, 0, 0)`;

    // Outgoing photo gently recedes via pure GPU transform
    const outScale = 1.03 + 0.04 * p;
    const outShiftX = -1.6 * p;
    outgoingPhoto.style.transform = `scale(${outScale.toFixed(4)}) translate3d(${outShiftX.toFixed(3)}%, 0, 0)`;

    // Zero-blur pre-feathered mist veil riding the exact wipe seam
    if (mistBand) {
      const edgeX = vw * (1 - p);
      const mistOpacity = Math.sin(Math.PI * rawT) * 0.96;
      mistBand.style.opacity = mistOpacity.toFixed(3);
      mistBand.style.transform = `translate3d(${(edgeX - vw * 0.19).toFixed(1)}px, 0, 0)`;
    }

    if (rawT < 1) {
      requestAnimationFrame(step);
    } else {
      incomingSlide.style.clipPath = 'none';
      incomingSlide.classList.remove('is-incoming');
      incomingSlide.classList.add('is-active');
      incomingPhoto.style.transform = '';

      outgoingSlide.classList.remove('is-outgoing');
      outgoingPhoto.style.transform = '';

      if (mistBand) {
        mistBand.style.opacity = '0';
      }

      state.isWiping = false;
      startAutoSlideTimer();
    }
  }

  requestAnimationFrame(step);
}

// ==========================================================================
// 4.6 SCROLL CHOREOGRAPHY (rAF-throttled + Auto-Pause Clouds Offscreen)
// ==========================================================================
function initScrollChoreography() {
  const hero = document.getElementById('heroSection');
  const slideStack = document.getElementById('heroSlides');
  const bottomCloud = document.getElementById('cloudBankBottom');
  const topCloud = document.getElementById('cloudLayerTop');
  const heroRail = document.getElementById('heroRail');

  // Pause cloud & Ken Burns animations when scrolled past hero for 60fps scrolling
  if (hero && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          hero.classList.toggle('is-offscreen', !entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    heroObs.observe(hero);
  }

  let scrollTicking = false;
  const scrollFill = document.getElementById('editorialScrollFill');

  // Awwwards staggered editorial reveals (50ms stagger, composite-only)
  const revealTargets = document.querySelectorAll(
    '.pillar-card, .temp-card, .feature-box, .corp-card, .policy-highlight-card, .blog-card'
  );
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-on-scroll');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealTargets.forEach((el) => revObs.observe(el));
  }

  function applyScrollFrame() {
    scrollTicking = false;
    const sy = window.scrollY;
    const vh = window.innerHeight || 800;

    // Update GPU scroll progress hairline
    if (scrollFill) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.min(1, Math.max(0, sy / maxScroll));
      scrollFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (sy > vh * 1.25) return;

    if (slideStack) {
      slideStack.style.transform = `translate3d(0, ${(0.36 * sy).toFixed(1)}px, 0)`;
    }

    if (bottomCloud) {
      const cloudScale = 1 + (0.28 * sy) / vh;
      bottomCloud.style.transform = `translate3d(0, ${(-0.34 * sy).toFixed(1)}px, 0) scale(${cloudScale.toFixed(4)})`;
    }

    if (topCloud) {
      const topOpacity = Math.min(1, sy / (0.45 * vh));
      topCloud.style.opacity = topOpacity.toFixed(3);
      topCloud.style.transform = `scaleY(-1) translate3d(0, ${(0.16 * sy).toFixed(1)}px, 0)`;
    }

    if (heroRail) {
      const railOpacity = Math.max(0, 1 - sy / (0.48 * vh));
      heroRail.style.opacity = railOpacity.toFixed(3);
      heroRail.style.transform = `translate3d(0, ${(0.18 * sy).toFixed(1)}px, 0)`;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(applyScrollFrame);
      }
    },
    { passive: true }
  );
}

// ==========================================================================
// 5. SEARCH & RESERVATION BAR (DESTINATION, CALENDAR & VISITORS POPOVERS)
// ==========================================================================
function initSearchBar() {
  const fieldDest = document.getElementById('fieldDest');
  const fieldCheckIn = document.getElementById('fieldCheckIn');
  const fieldCheckOut = document.getElementById('fieldCheckOut');
  const fieldVisitors = document.getElementById('fieldVisitors');

  const popDest = document.getElementById('popoverDest');
  const popCal = document.getElementById('popoverCalendar');
  const popVis = document.getElementById('popoverVisitors');

  const fields = [fieldDest, fieldCheckIn, fieldCheckOut, fieldVisitors];
  const popovers = [popDest, popCal, popVis];

  function closeAllPopovers() {
    popovers.forEach((p) => p?.classList.remove('is-open'));
    fields.forEach((f) => f?.classList.remove('is-active'));
  }

  function setActiveField(field, popover) {
    const alreadyOpen = popover?.classList.contains('is-open');
    closeAllPopovers();
    field?.classList.add('is-active');
    if (!alreadyOpen && popover) {
      popover.classList.add('is-open');
    }
  }

  fieldDest?.addEventListener('click', (e) => {
    e.stopPropagation();
    setActiveField(fieldDest, popDest);
  });

  fieldCheckIn?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.pickingCheckOut = false;
    closeAllPopovers();
    fieldCheckIn.classList.add('is-active');
    popCal.classList.add('is-open');
    renderCalendarGrid();
  });

  fieldCheckOut?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.pickingCheckOut = true;
    closeAllPopovers();
    fieldCheckOut.classList.add('is-active');
    popCal.classList.add('is-open');
    renderCalendarGrid();
  });

  fieldVisitors?.addEventListener('click', (e) => {
    e.stopPropagation();
    setActiveField(fieldVisitors, popVis);
  });

  // Destination options
  document.querySelectorAll('.dest-option').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.dest-option').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const label = btn.dataset.label;
      const filter = btn.dataset.filter;
      state.selectedDestLabel = label;
      state.selectedCategoryFilter = filter;

      const subEl = document.getElementById('destSubLabel');
      if (subEl) subEl.textContent = label;

      closeAllPopovers();
      fieldCheckIn.classList.add('is-active');
      popCal.classList.add('is-open');
      renderCalendarGrid();
    });
  });

  // Calendar month navigation
  document.getElementById('calPrevBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.calMonth--;
    if (state.calMonth < 0) {
      state.calMonth = 11;
      state.calYear--;
    }
    renderCalendarGrid();
  });

  document.getElementById('calNextBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.calMonth++;
    if (state.calMonth > 11) {
      state.calMonth = 0;
      state.calYear++;
    }
    renderCalendarGrid();
  });

  // Visitors steppers
  document.querySelectorAll('[data-visitor-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.dataset.visitorAction;
      if (action === 'adults-minus' && state.adults > 1) state.adults--;
      if (action === 'adults-plus' && state.adults < 30) state.adults++;
      if (action === 'children-minus' && state.children > 0) state.children--;
      if (action === 'children-plus' && state.children < 15) state.children++;
      updateVisitorsUI();
    });
  });

  // Send button scrolls to stays & applies filter
  document.getElementById('searchSendBtn')?.addEventListener('click', () => {
    closeAllPopovers();
    setFilterCategory(state.selectedCategoryFilter);
    document.getElementById('planesSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Click outside closes popovers
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar')) {
      closeAllPopovers();
      fieldCheckIn?.classList.add('is-active');
    }
  });

  renderCalendarGrid();
  updateDateLabels();
  updateVisitorsUI();
}

function renderCalendarGrid() {
  const titleEl = document.getElementById('calMonthTitle');
  const gridEl = document.getElementById('calGrid');
  if (!titleEl || !gridEl) return;

  titleEl.textContent = `${MONTHS_ES[state.calMonth]} ${state.calYear}`;
  gridEl.innerHTML = '';

  const firstDay = new Date(state.calYear, state.calMonth, 1);
  // Monday-first index (0 = Mon, 6 = Sun)
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day is-empty';
    gridEl.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(state.calYear, state.calMonth, d);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-day';
    btn.textContent = d;

    const ciTime = state.checkInDate ? state.checkInDate.getTime() : null;
    const coTime = state.checkOutDate ? state.checkOutDate.getTime() : null;
    const cellTime = cellDate.getTime();

    if (state.pickingCheckOut && ciTime && cellTime < ciTime) {
      btn.classList.add('is-disabled');
    }

    if (ciTime && cellTime === ciTime) {
      btn.classList.add('is-start');
    }
    if (coTime && cellTime === coTime) {
      btn.classList.add('is-end');
    }
    if (ciTime && coTime && cellTime > ciTime && cellTime < coTime) {
      btn.classList.add('is-in-range');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.pickingCheckOut) {
        state.checkInDate = cellDate;
        if (state.checkOutDate && state.checkOutDate < cellDate) {
          state.checkOutDate = null;
        }
        state.pickingCheckOut = true;
        document.getElementById('fieldCheckIn')?.classList.remove('is-active');
        document.getElementById('fieldCheckOut')?.classList.add('is-active');
        updateDateLabels();
        renderCalendarGrid();
      } else {
        state.checkOutDate = cellDate;
        state.pickingCheckOut = false;
        updateDateLabels();
        renderCalendarGrid();

        // Automatically open Visitors popover after picking check-out
        document.getElementById('popoverCalendar')?.classList.remove('is-open');
        document.getElementById('fieldCheckOut')?.classList.remove('is-active');
        document.getElementById('fieldVisitors')?.classList.add('is-active');
        document.getElementById('popoverVisitors')?.classList.add('is-open');
      }
    });

    gridEl.appendChild(btn);
  }
}

function updateDateLabels() {
  const ciSub = document.getElementById('checkInSub');
  const coSub = document.getElementById('checkOutSub');
  if (ciSub) ciSub.textContent = state.checkInDate ? formatShortDate(state.checkInDate) : 'Agregar fecha';
  if (coSub) coSub.textContent = state.checkOutDate ? formatShortDate(state.checkOutDate) : 'Agregar fecha';

  // Also sync detail page dates if open
  const detailCi = document.getElementById('detailCheckInText');
  const detailCo = document.getElementById('detailCheckOutText');
  if (detailCi) detailCi.textContent = state.checkInDate ? formatShortDate(state.checkInDate) : '22 Dic 2026';
  if (detailCo) detailCo.textContent = state.checkOutDate ? formatShortDate(state.checkOutDate) : '27 Dic 2026';
}

function updateVisitorsUI() {
  const total = state.adults + state.children;
  const label = `${total} ${total === 1 ? 'visitante' : 'visitantes'}`;

  const visSub = document.getElementById('visitorsSub');
  if (visSub) visSub.textContent = label;

  const adVal = document.getElementById('adultsVal');
  const chVal = document.getElementById('childrenVal');
  if (adVal) adVal.textContent = state.adults;
  if (chVal) chVal.textContent = state.children;

  const detailGuestsVal = document.getElementById('detailGuestsVal');
  if (detailGuestsVal) detailGuestsVal.textContent = total;

  updateDetailWhatsAppLink();
}

// ==========================================================================
// 6. RENDER "RECOMENDED PLACES TO STAY" / PLANES & EXPERIENCIAS GRID
// ==========================================================================
function renderPlansGrid() {
  const grid = document.getElementById('staysGrid');
  if (!grid) return;

  let filteredPlans = DUCHI_PLANS;

  // Apply category filter unless searching or viewing only favorites
  if (state.onlyFavorites) {
    filteredPlans = filteredPlans.filter((p) => state.likedIds.has(p.id));
  } else if (state.activeFilter === 'featured' && !state.searchQuery && state.priceRange === 'all') {
    filteredPlans = DUCHI_PLANS.slice(0, 8);
  } else if (state.activeFilter !== 'all' && state.activeFilter !== 'featured') {
    filteredPlans = filteredPlans.filter((p) => p.category === state.activeFilter);
  }

  // Apply text search filter
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.trim().toLowerCase();
    filteredPlans = filteredPlans.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.inclusions.some((inc) => inc.toLowerCase().includes(q))
    );
  }

  // Apply price range filter
  if (state.priceRange !== 'all') {
    filteredPlans = filteredPlans.filter((p) => {
      const val = parseCop(p.priceFormatted);
      if (state.priceRange === 'low') return val <= 260000;
      if (state.priceRange === 'mid') return val > 260000 && val <= 700000;
      if (state.priceRange === 'high') return val > 700000;
      return true;
    });
  }

  grid.innerHTML = '';

  if (filteredPlans.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: rgba(255,255,255,0.75); border-radius: 16px; color: var(--muted);">
      No se encontraron planes con ese filtro. Prueba limpiando la búsqueda o seleccionando <strong>Ver Todos (15 Planes)</strong>.
    </div>`;
    return;
  }

  filteredPlans.forEach((plan, index) => {
    const card = createPlanCardElement(plan, index);
    grid.appendChild(card);
  });

  observeCardEntrances();
  updateUtilityCounters();
}

function createPlanCardElement(plan, index) {
  const isLiked = state.likedIds.has(plan.id);
  const isCompared = state.compareIds.includes(plan.id);
  const article = document.createElement('article');
  article.className = 'stay-card clickable';
  article.dataset.planId = plan.id;
  article.style.transitionDelay = `${(index % 4) * 90}ms`;

  article.innerHTML = `
    <img class="stay-card-img" src="${plan.photo}" alt="${plan.name} - Club Duchi La Calera" loading="lazy" />
    <div class="stay-card-gradient"></div>
    <div class="stay-price-pill">${plan.priceFormatted} <span>${plan.priceUnit}</span></div>
    <button type="button" class="stay-compare-btn clickable ${isCompared ? 'is-selected' : ''}" title="Comparar este plan">
      ${isCompared ? '✓ Comparar' : '+ Comparar'}
    </button>
    <button type="button" class="stay-heart-btn ${isLiked ? 'is-liked' : ''}" aria-label="Guardar ${plan.name}">
      <svg viewBox="0 0 24 24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </button>
    <div class="stay-card-info">
      <span class="stay-card-cat">${plan.categoryLabel}</span>
      <h3 class="stay-card-title">${plan.name}</h3>
      <div class="stay-card-location">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <span>${plan.area}</span>
      </div>
      <div class="stay-card-rating">
        <div class="stars-row" aria-label="Calificación ${plan.rating} de 5">
          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
        </div>
        <span>${plan.rating}</span>
      </div>
    </div>
  `;

  // Compare toggle
  const compareBtn = article.querySelector('.stay-compare-btn');
  compareBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const idx = state.compareIds.indexOf(plan.id);
    if (idx > -1) {
      state.compareIds.splice(idx, 1);
    } else if (state.compareIds.length < 3) {
      state.compareIds.push(plan.id);
    }
    renderPlansGrid();
  });

  // Heart toggle (persisted in localStorage)
  const heartBtn = article.querySelector('.stay-heart-btn');
  heartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.likedIds.has(plan.id)) {
      state.likedIds.delete(plan.id);
      heartBtn.classList.remove('is-liked');
    } else {
      state.likedIds.add(plan.id);
      heartBtn.classList.add('is-liked');
    }
    try {
      localStorage.setItem('duchi_favorites', JSON.stringify(Array.from(state.likedIds)));
    } catch (err) {}
    heartBtn.classList.add('is-popping');
    setTimeout(() => heartBtn.classList.remove('is-popping'), 260);
    updateUtilityCounters();
    if (state.onlyFavorites) renderPlansGrid();
  });

  // Card click -> shared-element flight to detail page
  article.addEventListener('click', () => {
    const imgEl = article.querySelector('.stay-card-img');
    openDetailWithFlight(plan, imgEl);
  });

  return article;
}

function updateUtilityCounters() {
  const favEl = document.getElementById('favCountLabel');
  const cmpEl = document.getElementById('compareCountLabel');
  const cartEl = document.getElementById('navCartCount');
  if (favEl) favEl.textContent = state.likedIds.size;
  if (cmpEl) cmpEl.textContent = state.compareIds.length;
  if (cartEl) cartEl.textContent = state.cart.length;
}

function observeCardEntrances() {
  const cards = document.querySelectorAll('.stay-card');
  if (!('IntersectionObserver' in window)) {
    cards.forEach((c) => c.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((card) => observer.observe(card));
}

function setFilterCategory(category) {
  state.activeFilter = category;
  document.querySelectorAll('[data-filter-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.filterBtn === category);
  });
  const seeAllBtn = document.getElementById('seeAllPlansBtn');
  if (seeAllBtn) {
    seeAllBtn.classList.toggle('is-active', category === 'all');
    seeAllBtn.textContent = category === 'all' ? 'Ver Destacados (8)' : 'Ver Todos (15 Planes)';
  }
  renderPlansGrid();
}

// Setup filter tabs & See All button
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-filter-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilterCategory(btn.dataset.filterBtn);
    });
  });

  const seeAllBtn = document.getElementById('seeAllPlansBtn');
  if (seeAllBtn) {
    seeAllBtn.addEventListener('click', () => {
      const nextCat = state.activeFilter === 'all' ? 'featured' : 'all';
      setFilterCategory(nextCat);
    });
  }
});

// ==========================================================================
// 7. SHARED-ELEMENT FLIGHT CARD → FULL-SCREEN DETAIL PAGE
// ==========================================================================
function initDetailOverlay() {
  const backHomeBtn = document.getElementById('detailHomeCrumb');
  const closeDetailBtn = document.getElementById('detailCloseBtn');

  backHomeBtn?.addEventListener('click', closeDetailPage);
  closeDetailBtn?.addEventListener('click', closeDetailPage);

  // Detail guests steppers
  document.getElementById('detailGuestMinus')?.addEventListener('click', () => {
    if (state.adults > 1) {
      state.adults--;
      updateVisitorsUI();
    }
  });

  document.getElementById('detailGuestPlus')?.addEventListener('click', () => {
    if (state.adults < 30) {
      state.adults++;
      updateVisitorsUI();
    }
  });

  // Botón de pre-reserva demo cambia a verde en español
  const bookNowBtn = document.getElementById('detailBookNowBtn');
  bookNowBtn?.addEventListener('click', () => {
    bookNowBtn.classList.add('is-booked');
    bookNowBtn.textContent = 'Pre-reserva Registrada ✓';
  });
}

function openDetailWithFlight(plan, sourceImgEl) {
  state.activePlan = plan;
  const overlay = document.getElementById('detailOverlay');
  const mainPhotoWrap = document.getElementById('detailMainPhotoWrap');
  const mainPhoto = document.getElementById('detailMainPhoto');
  if (!overlay || !mainPhotoWrap || !mainPhoto) return;

  // Populate detail content
  populateDetailContent(plan);

  // Measure source rectangle before opening
  const startRect = sourceImgEl ? sourceImgEl.getBoundingClientRect() : null;

  // Prepare overlay
  mainPhoto.classList.remove('is-landed');
  overlay.classList.remove('is-landed');
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  if (window.updateNavSolidState) window.updateNavSolidState();

  // Measure target rectangle now that overlay is layout-ready
  const targetRect = mainPhotoWrap.getBoundingClientRect();

  // Stagger right-column blocks (70ms from 250ms)
  document.querySelectorAll('.detail-stagger').forEach((el, idx) => {
    el.style.transitionDelay = `${250 + idx * 70}ms`;
  });
  setTimeout(() => {
    overlay.classList.add('is-landed');
  }, 40);

  if (!startRect || startRect.width === 0) {
    mainPhoto.classList.add('is-landed');
    return;
  }

  // Create floating clone for the 900ms shared-element flight
  const clone = document.createElement('img');
  clone.src = plan.photo;
  clone.className = 'flight-clone';
  clone.style.top = `${startRect.top}px`;
  clone.style.left = `${startRect.left}px`;
  clone.style.width = `${startRect.width}px`;
  clone.style.height = `${startRect.height}px`;
  clone.style.borderRadius = '12px';
  document.body.appendChild(clone);

  const flightDuration = 900;
  const startTime = performance.now();

  function flyStep(now) {
    const rawT = Math.min(1, (now - startTime) / flightDuration);
    const p = easeInOutCubic(rawT);

    const curTop = startRect.top + (targetRect.top - startRect.top) * p;
    const curLeft = startRect.left + (targetRect.left - startRect.left) * p;
    const curW = startRect.width + (targetRect.width - startRect.width) * p;
    const curH = startRect.height + (targetRect.height - startRect.height) * p;
    const curRadius = 12 - 2 * p; // 12px -> 10px

    clone.style.top = `${curTop.toFixed(2)}px`;
    clone.style.left = `${curLeft.toFixed(2)}px`;
    clone.style.width = `${curW.toFixed(2)}px`;
    clone.style.height = `${curH.toFixed(2)}px`;
    clone.style.borderRadius = `${curRadius.toFixed(2)}px`;

    if (rawT < 1) {
      requestAnimationFrame(flyStep);
    } else {
      mainPhoto.src = plan.photoHiRes || plan.photo;
      mainPhoto.classList.add('is-landed');
      setTimeout(() => clone.remove(), 80);
    }
  }

  requestAnimationFrame(flyStep);
}

function populateDetailContent(plan) {
  document.getElementById('detailCrumbCat').textContent = plan.categoryLabel;
  document.getElementById('detailCrumbName').textContent = `${plan.name}, ${plan.area}`;

  const mainPhoto = document.getElementById('detailMainPhoto');
  mainPhoto.src = plan.photo;
  mainPhoto.alt = plan.name;

  // Interior thumbnails (3 real photos, 3rd has +14 overlay)
  const thumbsRow = document.getElementById('detailThumbsRow');
  if (thumbsRow) {
    thumbsRow.innerHTML = plan.thumbs
      .map(
        (tUrl, idx) => `
      <div class="detail-interior-thumb clickable" data-thumb-src="${tUrl}">
        <img src="${tUrl}" alt="${plan.name} vista ${idx + 1}" />
        ${idx === 2 ? '<div class="detail-thumb-more">+11</div>' : ''}
      </div>
    `
      )
      .join('');

    thumbsRow.querySelectorAll('.detail-interior-thumb').forEach((thumbEl) => {
      thumbEl.addEventListener('click', () => {
        mainPhoto.src = thumbEl.dataset.thumbSrc;
      });
    });
  }

  document.getElementById('detailTitle').textContent = plan.name;
  document.getElementById('detailAboutHeading').textContent = `Sobre ${plan.name}`;
  document.getElementById('detailDescription').textContent = plan.description;

  const incList = document.getElementById('detailInclusions');
  if (incList) {
    incList.innerHTML = plan.inclusions.map((item) => `<li>${item}</li>`).join('');
  }

  document.getElementById('detailPrice').innerHTML = `${plan.priceFormatted} <span>${plan.priceUnit}</span>`;
  document.getElementById('detailScheduleTag').textContent = plan.schedule;

  // Reset botón de pre-reserva y pasos del flujo de reserva
  const bookNowBtn = document.getElementById('detailBookNowBtn');
  if (bookNowBtn) {
    bookNowBtn.classList.remove('is-booked');
    bookNowBtn.textContent = 'Simular Pago en Línea (Bold Pagos · Demo)';
  }
  document.querySelectorAll('.booking-extra-chk').forEach((chk) => {
    chk.checked = false;
  });
  setDetailBookingStep(1);
  recalcDetailSubtotal();

  updateDateLabels();
  updateVisitorsUI();
  updateDetailWhatsAppLink();

  // Render 4 Similar Places to Stay cards
  const similarGrid = document.getElementById('similarStaysGrid');
  if (similarGrid) {
    similarGrid.innerHTML = '';
    const similarPlans = DUCHI_PLANS.filter((p) => p.id !== plan.id).slice(0, 4);
    similarPlans.forEach((simPlan, idx) => {
      const card = createPlanCardElement(simPlan, idx);
      card.classList.add('is-visible');
      similarGrid.appendChild(card);
    });
  }
}

function updateDetailWhatsAppLink() {
  // En modo portafolio WebZap, los botones de WhatsApp abren el modal informativo #webzapDemoModal
}

function closeDetailPage() {
  const overlay = document.getElementById('detailOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open', 'is-landed');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (window.updateNavSolidState) window.updateNavSolidState();
}

// ==========================================================================
// 8. GALLERY (FILTROS + LIGHTBOX), FAQ & FLOATING WHATSAPP CONCIERGE
// ==========================================================================
function getFilteredGallery() {
  if (state.activeGalleryFilter === 'all') return DUCHI_GALLERY;
  return DUCHI_GALLERY.filter((item) => item.cat === state.activeGalleryFilter);
}

function renderGallery() {
  const grid = document.getElementById('duchiGalleryGrid');
  if (!grid) return;

  const items = getFilteredGallery();
  grid.innerHTML = items
    .map(
      (item, idx) => `
    <button type="button" class="gallery-item clickable" data-gallery-idx="${idx}" title="Ampliar fotografía: ${item.caption}">
      <img src="${item.url}" alt="${item.caption}" loading="lazy" />
    </button>
  `
    )
    .join('');

  grid.querySelectorAll('.gallery-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      openGalleryLightbox(parseInt(btn.dataset.galleryIdx, 10) || 0);
    });
  });
}

function openGalleryLightbox(index) {
  const items = getFilteredGallery();
  if (!items.length) return;
  state.lightboxIndex = (index + items.length) % items.length;
  const item = items[state.lightboxIndex];
  const modal = document.getElementById('galleryLightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (img) img.src = item.url;
  if (cap) cap.textContent = `${state.lightboxIndex + 1} / ${items.length} · ${item.caption}`;
  if (modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function closeGalleryLightbox() {
  const modal = document.getElementById('galleryLightbox');
  if (modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item?.classList.toggle('is-open');
    });
  });
}

function openWebzapDemoModal() {
  const modal = document.getElementById('webzapDemoModal');
  if (modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function closeWebzapDemoModal() {
  const modal = document.getElementById('webzapDemoModal');
  if (modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function initFloatingWhatsApp() {
  document.querySelectorAll('[data-demo-wa]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openWebzapDemoModal();
    });
  });

  document.getElementById('closeWebzapDemoModal')?.addEventListener('click', closeWebzapDemoModal);
  document.getElementById('webzapDemoModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'webzapDemoModal') closeWebzapDemoModal();
  });
}

// ==========================================================================
// 9. NUEVAS FUNCIONALIDADES COMERCIALES: BUSCADOR, COMPARADOR, 4 PASOS,
//    CARRITO DE COMPRAS, CUENTA, BLOG Y NEWSLETTER
// ==========================================================================
const BLOG_ARTICLES = {
  'aguas-termales': {
    title: 'Aguas Termales de Club Duchi: Certificación Científica en La Calera',
    html: `
      <p style="margin-bottom: 14px;">Ubicadas en el <strong>Kilómetro 9 Vía Bogotá – La Calera</strong>, dentro de un complejo campestre de <strong>5.000 m²</strong> junto al Río Teusacá, las aguas termales de Club Duchi cuentan con certificación científica.</p>
      <p style="margin-bottom: 14px;">A diferencia de otras fuentes termales con olor fuerte, nuestras aguas son <strong>alcalinas y naturalmente carbonatadas</strong>, ricas en <strong>calcio y magnesio</strong>, y <strong>libres de azufre y hierro</strong>, lo que permite disfrutar sesiones prolongadas de relajación bajo nuestra pirámide energética.</p>
      <p>Contamos con tres temperaturas complementarias: <strong>Piscina Termal de 40°C</strong>, <strong>Piscina Termal de 38°C</strong> y <strong>Piscina Mineromedicinal de 34°C</strong> para realizar contraste térmico saludable.</p>
    `
  },
  'contraste-termico': {
    title: 'Cómo Aprovechar el Contraste Térmico (40°C, 38°C y 34°C)',
    html: `
      <p style="margin-bottom: 14px;">El recorrido de hidroterapia en Club Duchi está diseñado para alternar las piscinas alimentadas por manantiales termales con la piscina mineromedicinal (34°C) para regular la temperatura corporal.</p>
      <p style="margin-bottom: 14px;">En nuestros planes de Spa (sábados y domingos), este circuito se complementa con autoexfoliación en sales marinas, baño turco de eucalipto, sauna herbal, jacuzzi romano y masajes relajantes (de 25 o 50 minutos con piedras volcánicas o aceite esencial de chocolate).</p>
      <p><strong>Recomendación oficial:</strong> Hidratarse constantemente, usar gorro de baño obligatorio y reservar con al menos 48 horas de anticipación.</p>
    `
  },
  'guia-escapada': {
    title: 'Qué Llevar y Cómo Preparar tu Escapada en Pareja o Familia',
    html: `
      <p style="margin-bottom: 14px;"><strong>Qué traer:</strong> Vestido de baño (preferiblemente de dos piezas para facilitar masajes), gorro de baño, toalla, bata y sandalias antideslizantes. También puedes alquilar toalla ($10.000) o bata ($15.000), o comprar gorro ($2.500) y sandalias ($20.000) en recepción.</p>
      <p style="margin-bottom: 14px;"><strong>Horarios de hospedaje:</strong> En nuestros planes de Habitación &amp; Spa ($850.000) y Glamping Piramidal &amp; Spa ($800.000), el ingreso es a las 3:30 p. m. y la salida a las 12:00 m. (20 horas).</p>
      <p><strong>Normas de ingreso:</strong> Presentar documento físico en recepción. Ingreso habilitado para niños mayores de 4 años y adultos menores de 70 años. No se permite el ingreso de alimentos o bebidas externas.</p>
    `
  }
};

function setDetailBookingStep(stepNum) {
  document.querySelectorAll('.booking-step-tab').forEach((t) => {
    t.classList.toggle('is-active', String(t.dataset.bookingStep) === String(stepNum));
  });
  document.querySelectorAll('.booking-step-panel').forEach((p) => {
    p.classList.toggle('is-active', String(p.dataset.stepPanel) === String(stepNum));
  });
  recalcDetailSubtotal();
}

function getSelectedExtras() {
  const extras = [];
  document.querySelectorAll('.booking-extra-chk:checked').forEach((chk) => {
    extras.push({
      name: chk.dataset.extraName,
      price: parseInt(chk.dataset.extraPrice, 10) || 0
    });
  });
  return extras;
}

function recalcDetailSubtotal() {
  if (!state.activePlan) return;
  const base = parseCop(state.activePlan.priceFormatted);
  const extras = getSelectedExtras();
  const extrasSum = extras.reduce((acc, e) => acc + e.price, 0);
  const total = base + extrasSum;

  const totalEl = document.getElementById('detailTotalComputed');
  if (totalEl) totalEl.textContent = `${formatCop(total)} COP`;
}

function renderCartDrawer() {
  const body = document.getElementById('cartItemsBody');
  const totalLabel = document.getElementById('cartTotalLabel');
  const waBtn = document.getElementById('cartCheckoutWaBtn');
  if (!body) return;

  if (state.cart.length === 0) {
    body.innerHTML = `<p style="font-size: 13.5px; color: var(--muted); text-align: center; padding: 36px 10px;">
      Tu carrito está vacío. Abre cualquier plan de Club Duchi y haz clic en <strong>Agregar al Carrito</strong>.
    </p>`;
    if (totalLabel) totalLabel.textContent = '$0 COP';
    updateUtilityCounters();
    return;
  }

  let grandTotal = 0;
  body.innerHTML = state.cart
    .map((item, idx) => {
      grandTotal += item.total;
      const exStr = item.extras.length ? `Extras: ${item.extras.map((e) => e.name).join(', ')}` : 'Sin extras adicionales';
      return `
        <div class="cart-item-card">
          <div style="display: flex; justify-content: space-between; align-items: start; gap: 10px;">
            <strong style="font-size: 14px; color: var(--ink);">${item.planName}</strong>
            <button type="button" class="clickable" data-remove-cart="${idx}" style="font-size: 12px; color: #b93844; font-weight: 700;">Quitar</button>
          </div>
          <div style="font-size: 12px; color: var(--muted); margin: 4px 0;">
            ${item.dateStr} · ${item.timeSlot} · ${item.guests} visitantes
          </div>
          <div style="font-size: 11.5px; color: var(--light-muted); margin-bottom: 6px;">${exStr}</div>
          <div style="font-weight: 800; color: var(--forest-deep); font-size: 14px;">${formatCop(item.total)} COP</div>
        </div>
      `;
    })
    .join('');

  body.querySelectorAll('[data-remove-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cart.splice(parseInt(btn.dataset.removeCart, 10), 1);
      renderCartDrawer();
    });
  });

  if (totalLabel) totalLabel.textContent = `${formatCop(grandTotal)} COP`;
  updateUtilityCounters();
}

function renderCompareModal() {
  const wrap = document.getElementById('compareTableWrap');
  if (!wrap) return;

  const plans = state.compareIds.map((id) => DUCHI_PLANS.find((p) => p.id === id)).filter(Boolean);
  if (plans.length === 0) {
    wrap.innerHTML = `<p style="font-size: 14px; color: var(--muted); padding: 20px 0;">
      Aún no has seleccionado planes para comparar. Pulsa el botón <strong>+ Comparar</strong> en hasta 3 tarjetas del catálogo.
    </p>`;
    return;
  }

  wrap.innerHTML = `
    <div style="overflow-x: auto;">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Característica</th>
            ${plans.map((p) => `<th>${p.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Tarifa Oficial</strong></td>
            ${plans.map((p) => `<td><strong>${p.priceFormatted}</strong> ${p.priceUnit}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Categoría</strong></td>
            ${plans.map((p) => `<td>${p.categoryLabel}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Duración</strong></td>
            ${plans.map((p) => `<td>${p.duration}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Disponibilidad</strong></td>
            ${plans.map((p) => `<td>${p.schedule}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Incluidos Clave</strong></td>
            ${plans
              .map(
                (p) =>
                  `<td><ul style="padding-left: 16px; line-height: 1.55;">${p.inclusions
                    .slice(0, 4)
                    .map((i) => `<li>${i}</li>`)
                    .join('')}</ul></td>`
              )
              .join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  // Buscador de texto, rango de precio y favoritos
  document.getElementById('catalogSearchInput')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderPlansGrid();
  });

  document.getElementById('catalogPriceFilter')?.addEventListener('change', (e) => {
    state.priceRange = e.target.value;
    renderPlansGrid();
  });

  const favBtn = document.getElementById('catalogFavBtn');
  favBtn?.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    favBtn.classList.toggle('is-active', state.onlyFavorites);
    renderPlansGrid();
  });

  // Comparador Modal
  const cmpModal = document.getElementById('compareModal');
  document.getElementById('openCompareBtn')?.addEventListener('click', () => {
    renderCompareModal();
    cmpModal?.classList.add('is-open');
    cmpModal?.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('closeCompareModal')?.addEventListener('click', () => {
    cmpModal?.classList.remove('is-open');
    cmpModal?.setAttribute('aria-hidden', 'true');
  });

  // Carrito Drawer
  const cartDrawer = document.getElementById('cartDrawer');
  document.getElementById('openCartBtn')?.addEventListener('click', () => {
    renderCartDrawer();
    cartDrawer?.classList.add('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('closeCartBtn')?.addEventListener('click', () => {
    cartDrawer?.classList.remove('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'true');
  });

  // 4-Step Booking Tabs & Next Buttons inside Detail Overlay
  document.querySelectorAll('.booking-step-tab').forEach((tab) => {
    tab.addEventListener('click', () => setDetailBookingStep(tab.dataset.bookingStep));
  });
  document.querySelectorAll('[data-next-step]').forEach((btn) => {
    btn.addEventListener('click', () => setDetailBookingStep(btn.dataset.nextStep));
  });
  document.querySelectorAll('.booking-extra-chk').forEach((chk) => {
    chk.addEventListener('change', recalcDetailSubtotal);
  });
  document.getElementById('detailTimeSlot')?.addEventListener('change', recalcDetailSubtotal);
  document.getElementById('bookingName')?.addEventListener('input', recalcDetailSubtotal);

  // Add to Cart from Step 4
  document.getElementById('detailAddToCartBtn')?.addEventListener('click', () => {
    if (!state.activePlan) return;
    const extras = getSelectedExtras();
    const base = parseCop(state.activePlan.priceFormatted);
    const total = base + extras.reduce((a, e) => a + e.price, 0);
    state.cart.push({
      planId: state.activePlan.id,
      planName: state.activePlan.name,
      dateStr: state.checkInDate ? formatShortDate(state.checkInDate) : '22 Dic 2026',
      timeSlot: document.getElementById('detailTimeSlot')?.value || '9:00 a. m. – 12:00 m.',
      guests: state.adults + state.children,
      extras,
      total
    });
    renderCartDrawer();
    cartDrawer?.classList.add('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'false');
  });

  // Galería Filtros + Lightbox Controls
  document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeGalleryFilter = btn.dataset.galleryFilter;
      document.querySelectorAll('[data-gallery-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGallery();
    });
  });
  document.getElementById('lightboxPrev')?.addEventListener('click', () => openGalleryLightbox(state.lightboxIndex - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => openGalleryLightbox(state.lightboxIndex + 1));
  document.getElementById('lightboxClose')?.addEventListener('click', closeGalleryLightbox);
  document.getElementById('galleryLightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'galleryLightbox') closeGalleryLightbox();
  });

  // Cuenta de Clientes Recurrentes Modal
  const accModal = document.getElementById('accountModal');
  document.getElementById('openAccountBtn')?.addEventListener('click', () => {
    accModal?.classList.add('is-open');
    accModal?.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('closeAccountModal')?.addEventListener('click', () => {
    accModal?.classList.remove('is-open');
    accModal?.setAttribute('aria-hidden', 'true');
  });
  document.getElementById('accountForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('accName')?.value?.trim() || 'Cliente';
    const fb = document.getElementById('accountFeedback');
    if (fb) fb.textContent = `✓ Bienvenido(a), ${name}. Tu perfil demo de cliente recurrente está activo.`;
  });

  // Blog Modal
  const blogModal = document.getElementById('blogModal');
  document.querySelectorAll('[data-blog-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const art = BLOG_ARTICLES[btn.dataset.blogOpen];
      if (!art) return;
      document.getElementById('blogModalTitle').textContent = art.title;
      document.getElementById('blogModalBody').innerHTML = art.html;
      blogModal?.classList.add('is-open');
      blogModal?.setAttribute('aria-hidden', 'false');
    });
  });
  document.getElementById('closeBlogModal')?.addEventListener('click', () => {
    blogModal?.classList.remove('is-open');
    blogModal?.setAttribute('aria-hidden', 'true');
  });

  // Newsletter Form
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input) {
      input.value = '';
      input.placeholder = '✓ ¡Gracias! Te hemos registrado para promociones de Club Duchi.';
    }
  });

  // Escape key closes open modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeGalleryLightbox();
      closeWebzapDemoModal();
      cmpModal?.classList.remove('is-open');
      accModal?.classList.remove('is-open');
      blogModal?.classList.remove('is-open');
      cartDrawer?.classList.remove('is-open');
    }
  });

  updateUtilityCounters();
});
