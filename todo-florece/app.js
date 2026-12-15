/**
 * Todo Florece — Multi-Page Interactive Application
 * Shared persistent state (localStorage) across:
 *   index.html · tienda.html · bodas.html · talleres.html · blog.html
 * Features: ES/EN full bilingual sync, MXN/USD/EUR conversion, delivery planner,
 * product sheet with gift card message, shared cart drawer, wedding quote form,
 * blog reader modal, and scroll-triggered botanical animations.
 */

const STORAGE_KEY = 'tf_state_v1';

const FX_RATES = {
  MXN: 1,
  USD: 20,
  EUR: 21.5
};

const PRODUCTS = [
  {
    id: 'danza-floral',
    name: 'Danza Floral',
    category: 'bouquets',
    priceMxn: 3200,
    inStock: true,
    featured: true,
    badge: { es: 'Favorito de temporada', en: 'Seasonal Favorite' },
    desc: {
      es: 'Composición arquitectónica de temporada en tonos suaves y follaje orgánico, ideal para celebraciones y aniversarios en Cancún.',
      en: 'Architectural seasonal composition with organic foliage and soft blooms, crafted for celebrations and anniversaries in Cancún.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_cb76c4f15d56473391a8dccced8a7cc3~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_cb76c4f15d56473391a8dccced8a7cc3~mv2.jpg'
  },
  {
    id: 'lujo-escarlata',
    name: 'Lujo Escarlata',
    category: 'luxury',
    priceMxn: 4990,
    inStock: true,
    featured: false,
    badge: { es: 'Nuevo', en: 'New' },
    desc: {
      es: 'Rosas rojas de tallo largo seleccionadas una a una para declaraciones inolvidables en Cancún y Riviera Maya.',
      en: 'Hand-selected long-stem crimson roses designed for unforgettable gestures in Cancún and the Riviera Maya.'
    },
    img: 'https://static.wixstatic.com/media/61b994_b9c3ecf56143489a84c3a9b3e7eaf75a~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/61b994_b9c3ecf56143489a84c3a9b3e7eaf75a~mv2.jpg'
  },
  {
    id: 'flores-de-marfil',
    name: 'Flores de Marfil',
    category: 'bouquets',
    priceMxn: 2350,
    inStock: true,
    featured: false,
    badge: { es: 'Entrega hoy', en: 'Same-Day' },
    desc: {
      es: 'Paleta blanca y crema de inspiración nupcial con rosas y textura botánica delicada.',
      en: 'Bridal-inspired ivory and cream palette with garden roses and delicate botanical texture.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_badb546e88644b4eb518ad7cb59fd6d2~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_badb546e88644b4eb518ad7cb59fd6d2~mv2.jpg'
  },
  {
    id: 'pink-box',
    name: 'Pink Box',
    category: 'boxes',
    priceMxn: 2500,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Caja floral de autor en tonos rosados y lavanda armada en espuma hidratada de larga duración.',
      en: 'Signature blush and lavender flower box arranged in hydrated floral foam for lasting freshness.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_1f3af6f2a79149f9a0bf928f29f717ec~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_1f3af6f2a79149f9a0bf928f29f717ec~mv2.jpg'
  },
  {
    id: 'vin-romantique',
    name: 'Vin Romantique',
    category: 'bouquets',
    priceMxn: 2150,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Tonos borgoña, ciruela y rubor diseñados para veladas románticas en la Riviera Maya.',
      en: 'Deep burgundy, plum, and blush tones curated for romantic evenings in the Riviera Maya.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_dab3094f09744df9b519ce44b4532545~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_dab3094f09744df9b519ce44b4532545~mv2.jpg'
  },
  {
    id: 'corazon-ingles',
    name: 'Corazón Inglés',
    category: 'boxes',
    priceMxn: 3360,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Caja en forma de corazón con rosas inglesas y detalles botánicos de temporada.',
      en: 'Heart-shaped keepsake box overflowing with English garden roses and seasonal foliage.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_42507f6d04944c49a9b5cf2c56bc7ece~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_42507f6d04944c49a9b5cf2c56bc7ece~mv2.jpg'
  },
  {
    id: 'corazon-de-venus',
    name: 'Corazón de Venus',
    category: 'boxes',
    priceMxn: 2350,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Diseño en caja corazón con flores frescas de tonos cálidos y tarjeta dedicatoria incluida.',
      en: 'Heart-shaped floral composition in warm romantic tones with a printed gift card included.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_32f757ddbdb84b56adbca2a8f259011b~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_32f757ddbdb84b56adbca2a8f259011b~mv2.jpg'
  },
  {
    id: 'corazon-de-afrodita',
    name: 'Corazón de Afrodita',
    category: 'boxes',
    priceMxn: 2350,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Arreglo romántico en base corazón con mezcla de rosas y acentos de temporada.',
      en: 'Romantic heart arrangement blending fresh roses with delicate seasonal accents.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_c71e5de39a74496185b0eca1149e38c1~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_c71e5de39a74496185b0eca1149e38c1~mv2.jpg'
  },
  {
    id: 'corazon-de-gerberas',
    name: 'Corazón de Gerberas',
    category: 'boxes',
    priceMxn: 1780,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Gerberas vibrantes en caja corazón, perfecto para cumpleaños y detalles llenos de color.',
      en: 'Vibrant gerberas arranged in a heart box, perfect for birthdays and joyful celebrations.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_31f6d433b51348fdaa52f59b4a0fe20b~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_31f6d433b51348fdaa52f59b4a0fe20b~mv2.jpg'
  },
  {
    id: 'flora-amarilla',
    name: 'Flora Amarilla',
    category: 'yellow',
    priceMxn: 1640,
    inStock: true,
    featured: false,
    badge: { es: 'Flores amarillas', en: 'Yellow Blooms' },
    desc: {
      es: 'Selección luminosa en tonos solares y follaje fresco para celebrar nuevos comienzos.',
      en: 'Radiant sunlit yellow blooms paired with crisp green foliage to celebrate new beginnings.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_b8204a9d6c5b4f07b3df26218ff12303~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_b8204a9d6c5b4f07b3df26218ff12303~mv2.jpg'
  },
  {
    id: 'flora-tulipan',
    name: 'Flora Tulipán',
    category: 'spring',
    priceMxn: 1250,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Tulipanes frescos seleccionados cada mañana y envueltos en papel artesanal.',
      en: 'Fresh morning-selected tulips wrapped in artisanal botanical paper.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_30a850694f47495b9ac3d28eb7e76913~mv2.png/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_30a850694f47495b9ac3d28eb7e76913~mv2.png'
  },
  {
    id: 'carta-de-amor',
    name: 'Carta de Amor',
    category: 'bouquets',
    priceMxn: 1100,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Detalle romántico equilibrado con tarjeta dedicatoria impresa incluida.',
      en: 'Balanced romantic bouquet including a printed keepsake message card.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_37b2665cce034aecb3a77e435f4064ae~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_37b2665cce034aecb3a77e435f4064ae~mv2.jpg'
  },
  {
    id: 'te-de-primavera',
    name: 'Té de Primavera',
    category: 'spring',
    priceMxn: 750,
    inStock: true,
    featured: false,
    badge: null,
    desc: {
      es: 'Arreglo delicado y fresco de temporada, ideal para escritorio, agradecer o sorprender sin motivo.',
      en: 'Delicate seasonal tabletop arrangement, ideal for thank-you notes or spontaneous surprises.'
    },
    img: 'https://static.wixstatic.com/media/bb018c_da465526356f444f9a05093af6c3c8fa~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/bb018c_da465526356f444f9a05093af6c3c8fa~mv2.jpg'
  },
  {
    id: 'aura-imperial',
    name: 'Aura Imperial',
    category: 'luxury',
    priceMxn: 9900,
    inStock: false,
    featured: false,
    badge: { es: 'Temporada: dic – jun', en: 'Season: Dec – Jun' },
    desc: {
      es: 'Disponible en temporada: diciembre–junio. Ramo de 10 peonías rosas seleccionadas especialmente bajo pedido.',
      en: 'Seasonal availability: December–June. Hand-tied bouquet of 10 pink peonies curated specially to order.'
    },
    deliveryAccordion: {
      es: 'Las peonías son flores de temporada que se piden especialmente para ti. Por este motivo, la entrega comienza a partir de los 15 días hábiles después de realizada la compra. Te notificaremos por correo electrónico o mensaje de WhatsApp para acordar fecha de envío.',
      en: 'Peonies are seasonal blooms ordered specially for you. Delivery begins 15 business days after purchase; we will contact you via email or WhatsApp to coordinate your exact delivery date.'
    },
    img: 'https://static.wixstatic.com/media/61b994_d1f864eef766434ba0fe8213d02db088~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/61b994_d1f864eef766434ba0fe8213d02db088~mv2.jpg',
    gallery: [
      'https://static.wixstatic.com/media/61b994_d1f864eef766434ba0fe8213d02db088~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/61b994_d1f864eef766434ba0fe8213d02db088~mv2.jpg',
      'https://static.wixstatic.com/media/61b994_04c7a380f604431e861a27b9367dfba8~mv2.jpg/v1/fill/w_640,h_640,al_c,q_85,enc_avif,quality_auto/61b994_04c7a380f604431e861a27b9367dfba8~mv2.jpg'
    ]
  }
];

const BLOG_POSTS = [
  {
    id: 'espuma-floral',
    category: 'tips',
    author: 'Iris',
    date: { es: '22 feb · 2 min de lectura', en: 'Feb 22 · 2 min read' },
    title: {
      es: 'De esta forma haces durar más tus arreglos florales con espuma',
      en: 'How to make your floral foam arrangements last much longer'
    },
    excerpt: {
      es: 'Aprende a hidratar cajas, canastas y bases con espuma floral sin desarmar el diseño y protege tus flores del calor de Cancún.',
      en: 'Learn how to hydrate flower boxes, baskets, and foam-based designs without disturbing the stems—especially in Cancún’s warm climate.'
    },
    body: {
      es: [
        'Muchos de nuestros arreglos en caja, canasta o base decorativa se diseñan sobre espuma floral hidratada para mantener la forma exacta del diseño durante todo el evento o en tu hogar.',
        'Para prolongar su frescura varios días adicionales, nunca retires los tallos de la espuma. En su lugar, vierte lentamente medio vaso de agua fría directo al centro de la espuma cada dos días usando una jarra de pico fino.',
        'Mantén tu arreglo lejos del sol directo, corrientes fuertes de aire acondicionado y frutas maduras (que liberan etileno y aceleran la apertura de los pétalos).'
      ],
      en: [
        'Many of our signature flower boxes, baskets, and centerpiece bases are crafted in hydrated floral foam so every stem stays locked in its intended silhouette.',
        'To extend freshness by several days, never pull the stems out of the foam. Instead, slowly pour half a cup of cool water directly into the center of the foam every two days using a narrow-spout pitcher.',
        'Keep your arrangement away from direct sunlight, harsh AC vents, and ripening fruit bowls (which emit ethylene gas and speed up petal drop).'
      ]
    }
  },
  {
    id: 'detras-de-la-calma',
    category: 'weddings',
    author: 'Ricardo',
    date: { es: '18 feb · 1 min de lectura', en: 'Feb 18 · 1 min read' },
    title: {
      es: 'Detrás de la calma: lo que aprendí trabajando en una florería',
      en: 'Behind the calm: what I learned working inside a floral studio'
    },
    excerpt: {
      es: 'Una mirada real al trabajo en equipo, la precisión logística y la serenidad que se respira antes de cada boda en la Riviera Maya.',
      en: 'A behind-the-scenes look at the teamwork, logistical precision, and quiet focus behind every destination wedding in the Riviera Maya.'
    },
    body: {
      es: [
        'Cuando los novios llegan a su ceremonia frente al mar, todo se ve sereno y natural. Detrás de esa calma hay horas de recepción de flor fresca, hidratación controlada en cámara fría y coordinación minuto a minuto con el venue.',
        'Trabajar en Todo Florece me enseñó que el diseño floral no es solo estética: es puntualidad, respeto por la historia de cada pareja y saber resolver cualquier imprevisto del clima caribeño antes de que nadie lo note.',
        'Al final del día, ver la reacción al entrar al salón hace que cada madrugada en el estudio valga la pena.'
      ],
      en: [
        'When a couple walks into their beachfront ceremony, everything looks effortless and serene. Behind that calm lie hours of fresh flower intake, cold-room hydration, and minute-by-minute coordination with the resort team.',
        'Working at Todo Florece taught me that floral design is more than aesthetics—it is punctuality, respect for each couple’s story, and quietly adapting to Caribbean weather before anyone notices.',
        'At the end of the night, seeing the couple’s reaction when they step into their reception makes every 5:00 AM studio morning worth it.'
      ]
    }
  },
  {
    id: 'gypsophila-nube',
    category: 'flowers',
    author: 'Lu',
    date: { es: '22 dic 2025 · 2 min de lectura', en: 'Dec 22, 2025 · 2 min read' },
    title: {
      es: 'Gypsophila (Nube): historia, usos en bodas y cuidados',
      en: 'Gypsophila (Baby’s Breath): meaning, wedding styling & care'
    },
    excerpt: {
      es: 'Conocida como velo de novia o nube, la Gypsophila pasó de ser un relleno clásico a protagonizar instalaciones aéreas minimalistas.',
      en: 'Known as baby’s breath or “nube”, Gypsophila has evolved from a classic filler into the star of airy, minimalist wedding installations.'
    },
    body: {
      es: [
        'La Gypsophila —llamada cariñosamente “nube” o “velo de novia”— simboliza pureza, ligereza y amor duradero. Hoy es una de las grandes protagonistas del lujo discreto en bodas destino.',
        'Funciona de maravilla en arcos nubosos, pasillos de ceremonia y ramos monocromáticos porque resiste muy bien la humedad de Cancún y mantiene su volumen incluso al secarse.',
        'Si recibes un ramo con Gypsophila, cambia el agua cada dos días y recorta 1 cm de tallo en diagonal; cuando empiece a secar, puedes conservarla sin agua como flor preservada.'
      ],
      en: [
        'Gypsophila—affectionately called “nube” (cloud) or baby’s breath—symbolizes purity, lightness, and enduring love. Today it is a centerpiece of quiet-luxury destination weddings.',
        'It shines in cloud-like ceremony arches, aisle meadows, and monochromatic bouquets because it handles Cancún’s coastal humidity gracefully and holds its airy volume even as it dries.',
        'If you receive a bouquet featuring Gypsophila, refresh the water every two days and trim 1 cm off the stems at an angle; once it begins to dry, it transitions beautifully into a dried keepsake.'
      ]
    }
  }
];

const I18N = {
  es: {
    pageTitleHome: 'Todo Florece — Arte Floral y Bodas en Cancún y Riviera Maya',
    pageTitleShop: 'Tienda Online · Florería Cancún | Todo Florece',
    pageTitleWeddings: 'Bodas Destino en Cancún y Riviera Maya | Todo Florece',
    pageTitleWorkshops: 'Talleres Flores & Vino en Cancún | Todo Florece',
    pageTitleBlog: 'Blog y Cuidados Florales | Todo Florece',
    pageTitlePetalos: 'Club Pétalos · Programa de Recompensas | Todo Florece',
    pageTitleCheckout: 'Finalización de compra | Todo Florece',
    pageTitleProduct: 'Arreglo Floral | Todo Florece',
    pdpAddToCart: 'Agregar al carrito',
    pdpBuyNow: 'Comprar ahora →',
    pdpRelatedTitle: 'También te puede gustar',
    viewProductCta: 'Ver y pedir',
    pdpAccDeliveryTitle: 'Tiempos de entrega',
    pdpAccDeliveryDefault: 'Entregamos el mismo día en Cancún y Riviera Maya en tres bloques horarios (9:00–12:00, 12:00–16:00 y 16:00–19:00). Confirmamos salida y entrega con foto real por WhatsApp.',
    pdpAccCareTitle: 'Cuidados del arreglo',
    pdpAccCareText: 'Mantén tu arreglo en un espacio fresco, lejos del sol directo y corrientes fuertes de aire acondicionado. Si incluye espuma floral, añade medio vaso de agua fría al centro cada dos días sin retirar los tallos.',
    pdpShareLabel: 'Compartir:',
    skipToContent: 'Ir al contenido principal',
    utilityDelivery: 'Entregas hoy en Cancún y Riviera Maya · Bloques: 9–12h · 12–16h · 16–19h',
    utilityShort: 'Cancún · Riviera Maya',
    brandSub: 'Arte Floral y Bodas · Cancún',
    navHome: 'Inicio',
    navShop: 'Tienda',
    navWeddings: 'Bodas',
    navWorkshops: 'Talleres',
    navBlog: 'Blog',
    navPetalos: 'Pétalos',
    navQuote: 'Cotizar Boda',
    heroEyebrow: 'Cancún · Puerto Morelos · Riviera Maya',
    heroTitle: 'Arte floral que <em>florece hoy</em> en Cancún y en tu boda destino.',
    heroLead: 'Más de 10 años diseñando arreglos de temporada con entrega el mismo día y bodas destino a medida para parejas de todo el mundo.',
    heroCtaShop: 'Ir a la tienda online',
    heroCtaWedding: 'Explorar bodas destino',
    metricExpLabel: 'Trayectoria',
    metricExpVal: '10+ años en Cancún',
    metricClientsLabel: 'Parejas destino',
    metricClientsVal: '80% clientes internacionales',
    metricPayLabel: 'Facilidad',
    metricPayVal: 'Pagos en MXN, USD & EUR',
    catalogEyebrow: 'Florería en línea · Entrega el mismo día',
    catalogTitle: 'Selección de temporada',
    catalogDesc: 'Cada arreglo se arma la misma mañana con flor fresca de estación. Confirmamos tu entrega en tiempo real por WhatsApp.',
    viewFullShop: 'Ver tienda completa (14 arreglos) →',
    shopHeroEyebrow: 'Tienda en línea · Cancún y Riviera Maya',
    shopHeroTitle: 'Envía flores frescas hoy mismo',
    shopHeroLead: 'Elige tu fecha, horario y zona de entrega, personaliza tu tarjeta dedicatoria y confirma directo con nuestro estudio.',
    deliveryPlannerTitle: '1. Elige fecha, horario y zona antes de pedir',
    deliveryDateLabel: 'Fecha de entrega',
    deliveryWindowLabel: 'Bloque horario',
    deliveryZoneLabel: 'Zona de entrega',
    zoneCancunCentro: 'Cancún Centro / SM',
    zoneHotelera: 'Zona Hotelera Cancún',
    zonePuertoMorelos: 'Puerto Morelos',
    zonePlaya: 'Playa del Carmen / Riviera Maya',
    zoneNoteCancun: 'Entrega en Cancún · Confirmación por WhatsApp',
    zoneNoteRemote: 'Zona foránea · Tarifa de transporte se confirma al pedir',
    filterAll: 'Todos',
    filterBouquets: 'Ramos',
    filterBoxes: 'Corazones y cajas',
    filterYellow: 'Flores amarillas',
    filterSpring: 'Primavera',
    filterLuxury: 'Lujo',
    priceAll: 'Todos los precios',
    priceLow: 'Hasta $1,500 MXN',
    priceMid: '$1,500 – $3,000 MXN',
    priceHigh: 'Más de $3,000 MXN',
    searchLabel: 'Buscar arreglo',
    searchPlaceholder: 'Buscar por nombre o flor...',
    viewSheetAndCard: 'Ficha y tarjeta',
    addToCart: 'Agregar',
    addedFeedback: 'Agregado',
    soldOutAction: 'Solicitar bajo pedido',
    cardMessageLabel: 'Mensaje para la tarjeta dedicatoria (incluida)',
    phCardMessage: 'Escribe tu dedicatoria y cómo deseas firmarla (opcional)...',
    modalAddToOrder: 'Agregar al pedido con tarjeta',
    modalDeliveryPrefix: 'Entrega configurada:',
    cardLabelShort: 'Tarjeta',
    emptyTitle: 'Sin arreglos con ese filtro',
    emptyText: 'Prueba otra categoría o limpia tu búsqueda para ver toda la colección de hoy.',
    emptyReset: 'Ver todos los arreglos',
    atelierEyebrow: 'El Estudio · Arte Floral en Cancún',
    atelierTitle: 'Cada paleta nace como una acuarela hecha a mano para tu momento.',
    atelierText: 'En Todo Florece no trabajamos con catálogos rígidos. Seleccionamos tallos frescos resistentes al clima del Caribe y diseñamos cada ramo o boda cuidando la luz, la textura botánica y la armonía de color.',
    atelierPillar1: 'Flor fresca armada cada mañana en nuestro estudio de Av. Kohunlich.',
    atelierPillar2: 'Atención bilingüe directa para parejas en EE. UU., Canadá, Europa y México.',
    atelierPillar3: 'Seguimiento fotográfico y confirmación real por WhatsApp en cada entrega.',
    atelierCta: 'Conocer nuestro servicio de bodas →',
    portalsEyebrow: 'Explora Todo Florece',
    portalsTitle: 'Cada experiencia en su propio espacio',
    portalWeddingsTag: 'Bodas Destino',
    portalWeddingsTitle: 'Diseño floral para bodas en el Caribe',
    portalWeddingsDesc: 'Portafolio de arcos, centros de mesa, tendencias 2026, preguntas frecuentes y cotización personalizada en MXN, USD o EUR.',
    portalWeddingsLink: 'Ir a Bodas Destino →',
    portalWorkshopsTag: 'Experiencias',
    portalWorkshopsTitle: 'Talleres Flores & Vino',
    portalWorkshopsDesc: 'Aprende arte floral en nuestro estudio de Cancún o reserva un taller privado para despedidas de soltera y grupos.',
    portalWorkshopsLink: 'Ver Talleres →',
    portalBlogTag: 'Guías & Cuidados',
    portalBlogTitle: 'Blog del estudio',
    portalBlogDesc: 'Consejos reales de nuestro equipo para hacer durar más tus flores en clima cálido y conocer el detrás de cámaras.',
    portalBlogLink: 'Leer el Blog →',
    weddingsEyebrow: 'Bodas Destino · Cancún & Riviera Maya',
    weddingsHeroTitle: 'Floristería premium para bodas destino en Cancún y Riviera Maya',
    weddingsHeroLead: 'Más de 10 años diseñando bodas frente al mar para parejas de todo el mundo, con comunicación en menos de 24 horas y montaje integral.',
    weddingsHeroCta: 'Solicitar cotización personalizada',
    trendsEyebrow: 'Inspiración',
    trendsTitle: 'Tendencias florales 2026 en el Caribe',
    trend1Title: 'Diseño orgánico',
    trend1Text: 'Composiciones asimétricas con follaje tropical, texturas naturales y movimiento ligero.',
    trend2Title: 'Lujo discreto',
    trend2Text: 'Paletas monocromáticas en marfil, crema y verde con orquídeas, peonías y rosas de jardín.',
    trend3Title: 'Tropical glam',
    trend3Text: 'Exóticas de la región como anturios, heliconias y aves del paraíso en clave editorial.',
    trend4Title: 'Iluminación integrada',
    trend4Text: 'Velas flotantes, cristalería y luz cálida integrada en mesas y pasillos nocturnos.',
    processEyebrow: 'Cómo trabajamos',
    processTitle: 'Nuestro proceso en 4 pasos',
    step1Title: '1. Cuéntanos tu historia',
    step1Text: 'Completa el formulario con tu fecha, venue, invitados, estilo y tablero de Pinterest.',
    step2Title: '2. Propuesta en 48–72 h',
    step2Text: 'Recibes desglose claro de flores, follajes, transporte y mano de obra en MXN, USD o EUR.',
    step3Title: '3. Refinamos cada detalle',
    step3Text: 'Ajustamos paleta y cantidades por WhatsApp, correo o videollamada sin presiones.',
    step4Title: '4. Montaje y desmontaje',
    step4Text: 'Llegamos temprano el día de tu boda, coordinamos con tu planner/venue y recogemos al cierre.',
    faqEyebrow: 'Transparencia total',
    faqTitle: 'Preguntas frecuentes sobre bodas',
    faq1Q: '¿Cuánto tiempo antes debo contactarlos?',
    faq1A: 'Lo ideal es entre 6 y 12 meses antes (especialmente en temporada alta de diciembre a abril), aunque también atendemos fechas próximas según disponibilidad.',
    faq2Q: '¿Trabajan con bodas pequeñas o elopements?',
    faq2A: 'Sí. Diseñamos desde elopements íntimos frente al mar hasta celebraciones de más de 300 invitados.',
    faq3Q: '¿Qué incluye exactamente la cotización?',
    faq3A: 'Diseño floral personalizado, todas las flores y follajes, mano de obra, transporte al venue, montaje profesional y desmontaje.',
    faq4Q: '¿Puedo ver una muestra antes de la boda?',
    faq4A: 'Compartimos referencias visuales y trabajos previos similares; en presupuestos amplios ofrecemos prueba floral con costo adicional.',
    faq5Q: '¿Cubren venues lejanos en la Riviera Maya?',
    faq5A: 'Sí, cubrimos Cancún, Puerto Morelos, Playa del Carmen y toda la Riviera Maya (venues muy alejados pueden incluir cargo de transporte).',
    faq6Q: '¿Aceptan pagos en dólares, euros o pesos?',
    faq6A: 'Sí, recibimos pagos en MXN, USD y EUR mediante transferencia bancaria, PayPal o efectivo. Habitualmente 50% de anticipo y 50% una semana antes.',
    quoteTitle: 'Solicita tu cotización personalizada',
    quoteSub: 'Respuesta en menos de 24 horas en español o inglés.',
    fieldName: 'Nombre completo *',
    fieldEmail: 'Correo o WhatsApp *',
    fieldDate: 'Fecha estimada *',
    fieldGuests: 'Invitados aproximados',
    fieldVenue: 'Hotel o zona (Cancún / Riviera Maya)',
    fieldBudget: 'Presupuesto floral estimado',
    budgetUnsure: 'Aún por definir',
    fieldNotes: 'Paleta de colores, estilo o enlace de Pinterest',
    quoteSubmit: 'Enviar solicitud de cotización',
    quoteWhatsApp: 'Escribir directo por WhatsApp',
    weddingWaText: 'Hola Todo Florece, me gustaría cotizar las flores para mi boda en Cancún.',
    reviewsEyebrow: 'Parejas reales · Bodas destino',
    reviewsTitle: 'Lo que dicen quienes celebraron con nosotros',
    rev1Text: '“Planear nuestra boda destino desde Reino Unido sin wedding planner nos daba nervios, pero Sebastián y el equipo de Todo Florece captaron nuestra paleta desde la primera conversación por WhatsApp.”',
    rev1Place: 'Boda destino en Riviera Maya',
    rev2Text: '“Alex y todo el equipo lograron flores impecables a pesar del calor de Cancún, comunicación clarísima y montaje puntual sin que tuviéramos que preocuparnos por nada.”',
    rev2Place: 'Cancún, Q.R.',
    rev3Text: '“Flexibles con nuestro presupuesto, transparentes y con un gusto botánico extraordinario en Haven Riviera. Recomendados al 1000%.”',
    rev3Place: 'Haven Riviera · Cancún',
    workshopsHeroEyebrow: 'Talleres presenciales · Cancún',
    workshopsHeroTitle: 'Talleres Flores & Vino en nuestro estudio',
    workshopsHeroLead: 'Aprende técnicas de diseño floral mientras disfrutas una copa de vino, música y flores frescas de temporada. También organizamos ediciones privadas para despedidas y grupos.',
    workshopsPrivateCta: 'Cotizar taller privado por WhatsApp',
    workshopsWaText: 'Hola Todo Florece, me interesa información sobre los próximos talleres Flores & Vino o un taller privado en Cancún.',
    workshopsPastEyebrow: 'Trayectoria',
    workshopsPastTitle: 'Ediciones anteriores de Flores & Vino',
    ws1Meta: 'Estudio Todo Florece · Cancún',
    ws1Title: 'Flores & Vino — Edición 22',
    ws1Desc: 'Diseño de centro de mesa orgánico con flores frescas de temporada, copa de vino y guía paso a paso.',
    ws2Meta: 'Selina Cancun Hotel Zone',
    ws2Title: 'Flores & Catrinas',
    ws2Desc: 'Edición especial de otoño combinando cempasúchil, follajes oscuros y flores de temporada frente a la laguna.',
    ws3Meta: 'Estudio Todo Florece · Cancún',
    ws3Title: 'Flores & Vino — Especial Primavera',
    ws3Desc: 'Ramos espirales en tonos pastel y amarillos con técnicas de hidratación para el clima cálido de Cancún.',
    ws4Meta: 'Grupos privados · Cancún & Riviera Maya',
    ws4Title: 'Talleres privados y Bridal Showers',
    ws4Desc: 'Llevamos flores, bases, herramientas y asesoría a tu hotel, villa o a nuestro estudio (mínimo 6 personas).',
    blogHeroEyebrow: 'Blog & Cuidados · Todo Florece',
    blogHeroTitle: 'Guías florales desde nuestro estudio en Cancún',
    blogHeroLead: 'Consejos prácticos escritos por nuestro equipo (Iris, Ricardo y Lu) para cuidar tus arreglos y conocer cómo preparamos cada boda.',
    blogFilterAll: 'Todos',
    blogFilterTips: 'Cuidados',
    blogFilterWeddings: 'Bodas',
    blogFilterFlowers: 'Flores',
    blogReadMore: 'Leer artículo →',
    petalosHeroEyebrow: 'Programa de Fidelización · 10% en recompensas',
    petalosHeroTitle: 'Club Pétalos',
    petalosCompactLead: 'Gana puntos en cada compra o taller y conviértelos en descuentos directos en tus próximas flores.',
    petalosBecomeMember: 'Hazte miembro',
    pStep1Title: 'Hazte miembro',
    pStep1Text: 'Inicia sesión o regístrate en segundos y recibe 250 Pétalos de bienvenida ($25 MXN) al instante.',
    pStep2Title: 'Gana Pétalos',
    pStep3Title: 'Canjea recompensas',
    pWay1Title: 'Comprar un arreglo',
    pWay1Sub: 'Tienda en línea',
    pWay2Title: 'Entradas a talleres',
    pWay2Sub: 'Flores & Vino',
    pWay3Title: 'Confirmar asistencia',
    pWay3Sub: 'RSVP a eventos',
    pWay4Title: 'Registro en la web',
    pWay4Sub: 'Bono de bienvenida',
    petalosFlexLabel: 'Recompensa flexible',
    petalosFlexRate: '10 Pétalos = $1 MXN de descuento',
    petalosFlexSub: 'Equivale a 10% de retorno directo en cada pedido.',
    petalosCalcLabel: 'Si pides:',
    petalosCalcValuePrefix: 'Descuento equivalente (10%):',
    authGoogle: 'Continuar con Google',
    authFacebook: 'Continuar con Facebook',
    authEmailBtn: 'Continuar con correo electrónico',
    authModalEyebrow: 'Club Pétalos · +250 Pétalos de bienvenida',
    authModalTitle: 'Inicia sesión o regístrate',
    authOr: 'o con tu correo',
    authSubmitEmail: 'Crear cuenta y recibir 250 Pétalos',
    memberShopCta: 'Usar en Tienda',
    memberLogout: 'Cerrar sesión',
    memberHello: '¡Bienvenido(a)',
    memberBalanceLabel: 'Saldo activo: 250 Pétalos',
    clubEyebrow: 'Talleres presenciales & Programa Pétalos',
    clubTitle: 'Recibe la próxima fecha de Flores & Vino y acumula puntos Pétalos.',
    clubDesc: 'Abrimos grupos reducidos cada temporada en Cancún. Déjanos tu correo para enterarte antes que nadie.',
    clubEmailLabel: 'Tu correo electrónico',
    clubSubmit: 'Unirme',
    footerTagline: 'Arte floral y diseño de bodas destino en Cancún, Puerto Morelos y Riviera Maya.',
    footerStudio: 'Estudio Cancún',
    footerHours: 'Lun – Sáb: 8:00 – 20:00<br />Dom: 10:00 – 18:00',
    footerContact: 'Contacto directo',
    footerQuoteLink: 'Cotizar boda destino',
    footerInfo: 'Secciones',
    footerCopy: '© 2026 Todo Florece Cancún. Propuesta de rediseño multipágina.',
    footerLangNote: 'Disponible en Español · English',
    cartTitle: 'Tu pedido floral',
    cartEmpty: 'Aún no agregas arreglos a tu pedido.',
    cartSubtotal: 'Subtotal',
    cartCheckout: 'Finalizar compra →',
    cartWaQuick: 'O pedir rápido por WhatsApp',
    checkoutBackShop: '← Volver a la tienda',
    checkoutEyebrow: 'Compra segura · Cancún y Riviera Maya',
    checkoutTitle: 'Finalización de compra',
    checkoutEmptyTitle: 'Tu carrito está vacío',
    checkoutEmptyText: 'Explora nuestra selección de temporada y agrega un arreglo con dedicatoria antes de finalizar tu compra.',
    coStep1Title: 'Quién envía y quién recibe',
    coSenderName: 'Tu nombre *',
    coSenderPhone: 'Tu WhatsApp o correo *',
    coRecipientName: 'Nombre de quien recibe *',
    coRecipientPhone: 'Teléfono de quien recibe',
    coAddress: 'Dirección de entrega o Hotel + Habitación *',
    phCoAddress: 'Calle, Supermanzana, o nombre del resort y habitación...',
    coStep2Title: 'Fecha, horario y zona',
    coStep3Title: 'Método de pago',
    payCardTitle: 'Tarjeta de crédito o débito',
    payCardSub: 'Visa · Mastercard · American Express',
    payPaypalSub: 'Ideal para pagos en USD o EUR',
    paySpeiTitle: 'Transferencia bancaria (SPEI)',
    paySpeiSub: 'Te enviamos CLABE al confirmar',
    payWaTitle: 'Confirmar y pagar por WhatsApp',
    payWaSub: 'Atención directa con el estudio',
    coSubmitBtn: 'Finalizar pedido',
    coSummaryTitle: 'Resumen de tu pedido',
    coPetalosToggle: 'Canjear 250 Pétalos de bienvenida',
    coShippingLabel: 'Envío',
    coShippingFree: 'Gratis (Cancún)',
    coPetalosDiscount: 'Club Pétalos (-250)',
    coTotalLabel: 'Total',
    receiptEyebrow: 'Pedido confirmado',
    receiptWaCta: 'Enviar comprobante por WhatsApp',
    errRequired: 'Este campo es obligatorio.',
    quoteSuccess: 'Recibimos tu solicitud. Te responderemos en menos de 24 horas con una propuesta a medida.',
    clubSuccess: 'Listo. Te avisaremos en cuanto abramos la próxima fecha de taller y tu registro en Pétalos.',
    clubError: 'Ingresa un correo electrónico válido.',
    phContact: 'nombre@correo.com / +52...',
    phVenue: 'Ej. Puerto Morelos, Playa del Carmen...',
    phNotes: 'Tonos marfil, verde olivo, estilo orgánico...',
    phClubEmail: 'tu@correo.com',
    ariaOpenCart: 'Abrir carrito',
    ariaCloseCart: 'Cerrar carrito',
    ariaOpenMenu: 'Abrir menú',
    ariaCloseMenu: 'Cerrar menú',
    ariaCloseModal: 'Cerrar ventana'
  },
  en: {
    pageTitleHome: 'Todo Florece — Floral Art & Destination Weddings in Cancún',
    pageTitleShop: 'Online Flower Shop · Cancún | Todo Florece',
    pageTitleWeddings: 'Destination Weddings in Cancún & Riviera Maya | Todo Florece',
    pageTitleWorkshops: 'Flowers & Wine Workshops in Cancún | Todo Florece',
    pageTitleBlog: 'Floral Care & Studio Blog | Todo Florece',
    pageTitlePetalos: 'Pétalos Rewards Club · Loyalty Program | Todo Florece',
    pageTitleCheckout: 'Checkout | Todo Florece',
    pageTitleProduct: 'Floral Arrangement | Todo Florece',
    pdpAddToCart: 'Add to cart',
    pdpBuyNow: 'Buy now →',
    pdpRelatedTitle: 'You may also like',
    viewProductCta: 'View & order',
    pdpAccDeliveryTitle: 'Delivery times',
    pdpAccDeliveryDefault: 'Same-day delivery across Cancún and the Riviera Maya in three windows (9–12, 12–4, and 4–7 PM). We send live photo confirmation via WhatsApp upon delivery.',
    pdpAccCareTitle: 'Floral care tips',
    pdpAccCareText: 'Keep your blooms in a cool spot away from direct sunlight and harsh AC vents. For foam-based arrangements, gently pour half a cup of cool water into the center every two days without pulling out the stems.',
    pdpShareLabel: 'Share:',
    skipToContent: 'Skip to main content',
    utilityDelivery: 'Same-day delivery in Cancún & Riviera Maya · Windows: 9–12 · 12–4 · 4–7 PM',
    utilityShort: 'Cancún · Riviera Maya',
    brandSub: 'Floral Art & Weddings · Cancún',
    navHome: 'Home',
    navShop: 'Shop',
    navWeddings: 'Weddings',
    navWorkshops: 'Workshops',
    navBlog: 'Blog',
    navPetalos: 'Pétalos',
    navQuote: 'Quote Wedding',
    heroEyebrow: 'Cancún · Puerto Morelos · Riviera Maya',
    heroTitle: 'Botanical art that <em>blooms today</em> in Cancún & at your destination wedding.',
    heroLead: 'Over 10 years designing seasonal same-day arrangements and bespoke destination weddings for couples from around the world.',
    heroCtaShop: 'Visit online shop',
    heroCtaWedding: 'Explore destination weddings',
    metricExpLabel: 'Experience',
    metricExpVal: '10+ years in Cancún',
    metricClientsLabel: 'Destination couples',
    metricClientsVal: '80% international clients',
    metricPayLabel: 'Payments',
    metricPayVal: 'MXN, USD & EUR accepted',
    catalogEyebrow: 'Online Flower Shop · Same-day delivery',
    catalogTitle: 'Seasonal selection',
    catalogDesc: 'Every arrangement is crafted each morning with fresh seasonal stems. We confirm every delivery live via WhatsApp.',
    viewFullShop: 'Browse full shop (14 arrangements) →',
    shopHeroEyebrow: 'Online Flower Shop · Cancún & Riviera Maya',
    shopHeroTitle: 'Send fresh seasonal flowers today',
    shopHeroLead: 'Choose your delivery date, time window, and area, write your personal gift card, and confirm directly with our studio.',
    deliveryPlannerTitle: '1. Choose date, time window & area before ordering',
    deliveryDateLabel: 'Delivery date',
    deliveryWindowLabel: 'Time window',
    deliveryZoneLabel: 'Delivery area',
    zoneCancunCentro: 'Downtown Cancún',
    zoneHotelera: 'Cancún Hotel Zone',
    zonePuertoMorelos: 'Puerto Morelos',
    zonePlaya: 'Playa del Carmen / Riviera Maya',
    zoneNoteCancun: 'Cancún delivery · Live WhatsApp confirmation',
    zoneNoteRemote: 'Extended zone · Transport fee confirmed at checkout',
    filterAll: 'All',
    filterBouquets: 'Bouquets',
    filterBoxes: 'Hearts & Boxes',
    filterYellow: 'Yellow Blooms',
    filterSpring: 'Spring',
    filterLuxury: 'Luxury',
    priceAll: 'All prices',
    priceLow: 'Up to $1,500 MXN',
    priceMid: '$1,500 – $3,000 MXN',
    priceHigh: 'Over $3,000 MXN',
    searchLabel: 'Search arrangements',
    searchPlaceholder: 'Search by name or flower...',
    viewSheetAndCard: 'Details & card',
    addToCart: 'Add',
    addedFeedback: 'Added',
    soldOutAction: 'Request custom order',
    cardMessageLabel: 'Gift card message (included)',
    phCardMessage: 'Write your message and how you would like to sign it (optional)...',
    modalAddToOrder: 'Add to order with gift card',
    modalDeliveryPrefix: 'Selected delivery:',
    cardLabelShort: 'Gift card',
    emptyTitle: 'No arrangements match that filter',
    emptyText: 'Try another category or clear your search to explore today’s full collection.',
    emptyReset: 'Show all arrangements',
    atelierEyebrow: 'The Studio · Floral Art in Cancún',
    atelierTitle: 'Every palette begins like a hand-painted watercolor for your moment.',
    atelierText: 'At Todo Florece we never rely on rigid templates. We curate fresh, Caribbean-resilient stems and compose every bouquet or wedding around natural light, botanical texture, and color harmony.',
    atelierPillar1: 'Fresh stems arranged every morning at our Av. Kohunlich studio in Cancún.',
    atelierPillar2: 'Direct bilingual care for couples across the US, Canada, Europe, and Mexico.',
    atelierPillar3: 'Live photo confirmation and real WhatsApp tracking on every delivery.',
    atelierCta: 'Explore our destination weddings →',
    portalsEyebrow: 'Explore Todo Florece',
    portalsTitle: 'Every experience in its own space',
    portalWeddingsTag: 'Destination Weddings',
    portalWeddingsTitle: 'Luxury wedding florals in the Caribbean',
    portalWeddingsDesc: 'Ceremony arches, reception centerpieces, 2026 floral trends, transparent FAQ, and custom quotes in MXN, USD, or EUR.',
    portalWeddingsLink: 'Go to Weddings →',
    portalWorkshopsTag: 'Experiences',
    portalWorkshopsTitle: 'Flowers & Wine Workshops',
    portalWorkshopsDesc: 'Learn floral artistry in our Cancún studio or book a private workshop for bridal showers and destination groups.',
    portalWorkshopsLink: 'View Workshops →',
    portalBlogTag: 'Guides & Care',
    portalBlogTitle: 'Studio Blog',
    portalBlogDesc: 'Practical flower-care guides written by our Cancún studio team and behind-the-scenes wedding stories.',
    portalBlogLink: 'Read the Blog →',
    weddingsEyebrow: 'Destination Weddings · Cancún & Riviera Maya',
    weddingsHeroTitle: 'Luxury floral design for destination weddings in Cancún & Riviera Maya',
    weddingsHeroLead: 'Over 10 years crafting oceanfront wedding florals for international couples, with under-24h replies and full-service setup.',
    weddingsHeroCta: 'Request a custom quote',
    trendsEyebrow: 'Inspiration',
    trendsTitle: '2026 Caribbean wedding floral trends',
    trend1Title: 'Organic design',
    trend1Text: 'Asymmetrical silhouettes with tropical foliage, natural textures, and airy movement.',
    trend2Title: 'Quiet luxury',
    trend2Text: 'Monochromatic ivory, cream, and sage palettes featuring orchids, peonies, and garden roses.',
    trend3Title: 'Tropical glam',
    trend3Text: 'Regional exotics like anthuriums, heliconias, and birds of paradise styled editorially.',
    trend4Title: 'Integrated lighting',
    trend4Text: 'Floating candles, fine glassware, and warm lighting woven into evening tablescapes.',
    processEyebrow: 'How we work',
    processTitle: 'Our 4-step wedding process',
    step1Title: '1. Share your story',
    step1Text: 'Send us your date, resort or venue, guest count, style, and Pinterest inspiration.',
    step2Title: '2. Proposal in 48–72h',
    step2Text: 'Receive an itemized breakdown of flowers, foliage, transport, and labor in MXN, USD, or EUR.',
    step3Title: '3. Refine every detail',
    step3Text: 'Adjust colors and quantities via WhatsApp, email, or video call with zero pressure.',
    step4Title: '4. Setup & teardown',
    step4Text: 'We arrive early on wedding day, coordinate with your planner/venue, and handle strike.',
    faqEyebrow: 'Full transparency',
    faqTitle: 'Wedding frequently asked questions',
    faq1Q: 'How far in advance should we reach out?',
    faq1A: 'Ideally 6–12 months ahead (especially for peak season Dec–Apr), though we also accommodate closer dates when available.',
    faq2Q: 'Do you work with intimate weddings or elopements?',
    faq2A: 'Yes—we design everything from intimate beachfront elopements to 300+ guest celebrations.',
    faq3Q: 'What is included in a wedding quote?',
    faq3A: 'Custom floral design, all flowers and foliage, design labor, venue transport, professional setup, and teardown.',
    faq4Q: 'Can we preview flowers before the wedding?',
    faq4A: 'We share visual mood references and similar past work; trial arrangements are available at extra cost for larger budgets.',
    faq5Q: 'Do you cover remote Riviera Maya venues?',
    faq5A: 'Yes, we cover Cancún, Puerto Morelos, Playa del Carmen, and the entire Riviera Maya (remote venues may incur a transport fee).',
    faq6Q: 'Do you accept USD, EUR, or MXN?',
    faq6A: 'Yes, we accept MXN, USD, and EUR via bank transfer, PayPal, or cash (standard split: 50% deposit, 50% one week prior).',
    quoteTitle: 'Request your custom wedding quote',
    quoteSub: 'We reply within 24 hours in English or Spanish.',
    fieldName: 'Full name *',
    fieldEmail: 'Email or WhatsApp *',
    fieldDate: 'Estimated wedding date *',
    fieldGuests: 'Approximate guest count',
    fieldVenue: 'Resort or area (Cancún / Riviera Maya)',
    fieldBudget: 'Estimated floral budget',
    budgetUnsure: 'Still deciding',
    fieldNotes: 'Color palette, floral style, or Pinterest board link',
    quoteSubmit: 'Send wedding quote request',
    quoteWhatsApp: 'Message us on WhatsApp',
    weddingWaText: 'Hello Todo Florece, I would like to request a floral quote for my destination wedding in Cancún.',
    reviewsEyebrow: 'Real couples · Destination weddings',
    reviewsTitle: 'Kind words from couples who celebrated with us',
    rev1Text: '“Planning our destination wedding from the UK without a planner felt daunting, but Sebastian and the Todo Florece team nailed our palette from the very first WhatsApp message.”',
    rev1Place: 'Riviera Maya Destination Wedding',
    rev2Text: '“Alex and the entire team delivered impeccable blooms even in the Cancún heat, crystal-clear communication, and punctual setup with zero stress.”',
    rev2Place: 'Cancún, Mexico',
    rev3Text: '“Flexible with our budget, transparent, and extraordinary botanical taste at Haven Riviera. 1000% recommended.”',
    rev3Place: 'Haven Riviera · Cancún',
    workshopsHeroEyebrow: 'In-studio workshops · Cancún',
    workshopsHeroTitle: 'Flowers & Wine workshops in our studio',
    workshopsHeroLead: 'Learn floral design techniques over a glass of wine, music, and fresh seasonal blooms. We also host private sessions for bridal showers and destination groups.',
    workshopsPrivateCta: 'Inquire about a private workshop on WhatsApp',
    workshopsWaText: 'Hello Todo Florece, I would like info about upcoming Flowers & Wine workshops or booking a private session in Cancún.',
    workshopsPastEyebrow: 'Past editions',
    workshopsPastTitle: 'Previous Flowers & Wine gatherings',
    ws1Meta: 'Todo Florece Studio · Cancún',
    ws1Title: 'Flowers & Wine — Edition 22',
    ws1Desc: 'Organic centerpiece design with fresh seasonal blooms, wine pairing, and guided instruction.',
    ws2Meta: 'Selina Cancun Hotel Zone',
    ws2Title: 'Flowers & Catrinas',
    ws2Desc: 'Special autumn edition combining marigolds, moody foliage, and seasonal blooms by the lagoon.',
    ws3Meta: 'Todo Florece Studio · Cancún',
    ws3Title: 'Flowers & Wine — Spring Special',
    ws3Desc: 'Hand-tied spiral bouquets in pastel and sunlit hues with warm-climate hydration techniques.',
    ws4Meta: 'Private groups · Cancún & Riviera Maya',
    ws4Title: 'Private Workshops & Bridal Showers',
    ws4Desc: 'We bring flowers, vessels, tools, and guidance to your resort, villa, or our Cancún studio (6+ guests).',
    blogHeroEyebrow: 'Blog & Flower Care · Todo Florece',
    blogHeroTitle: 'Floral guides from our Cancún studio',
    blogHeroLead: 'Practical flower-care advice written by our team (Iris, Ricardo, and Lu) plus behind-the-scenes stories from wedding days.',
    blogFilterAll: 'All',
    blogFilterTips: 'Care Tips',
    blogFilterWeddings: 'Weddings',
    blogFilterFlowers: 'Flowers',
    blogReadMore: 'Read article →',
    petalosHeroEyebrow: 'Loyalty Program · 10% back in rewards',
    petalosHeroTitle: 'Pétalos Club',
    petalosCompactLead: 'Earn points on every flower order or workshop and turn them into instant discounts.',
    petalosBecomeMember: 'Become a member',
    pStep1Title: 'Become a member',
    pStep1Text: 'Sign in or join in seconds and receive 250 welcome Pétalos ($25 MXN value) immediately.',
    pStep2Title: 'Earn Pétalos',
    pStep3Title: 'Redeem rewards',
    pWay1Title: 'Order a floral arrangement',
    pWay1Sub: 'Online flower shop',
    pWay2Title: 'Book a workshop ticket',
    pWay2Sub: 'Flowers & Wine',
    pWay3Title: 'Event RSVP',
    pWay3Sub: 'Studio gatherings',
    pWay4Title: 'Website signup',
    pWay4Sub: 'Welcome bonus',
    petalosFlexLabel: 'Flexible reward',
    petalosFlexRate: '10 Pétalos = $1 MXN off',
    petalosFlexSub: 'Equivalent to 10% direct cashback on every order.',
    petalosCalcLabel: 'Order amount:',
    petalosCalcValuePrefix: 'Redeemable discount (10%):',
    authGoogle: 'Continue with Google',
    authFacebook: 'Continue with Facebook',
    authEmailBtn: 'Continue with email',
    authModalEyebrow: 'Pétalos Club · +250 welcome Pétalos',
    authModalTitle: 'Sign in or create account',
    authOr: 'or with your email',
    authSubmitEmail: 'Join & claim 250 Pétalos',
    memberShopCta: 'Redeem in Shop',
    memberLogout: 'Sign out',
    memberHello: 'Welcome',
    memberBalanceLabel: 'Active balance: 250 Pétalos',
    clubEyebrow: 'In-Studio Workshops & Pétalos Loyalty',
    clubTitle: 'Get first notice of our next Flowers & Wine date & earn Pétalos points.',
    clubDesc: 'We open small-group workshops each season in Cancún. Leave your email to hear about new dates first.',
    clubEmailLabel: 'Your email address',
    clubSubmit: 'Join list',
    footerTagline: 'Bespoke floral art and destination wedding design across Cancún, Puerto Morelos, and the Riviera Maya.',
    footerStudio: 'Cancún Studio',
    footerHours: 'Mon – Sat: 8:00 AM – 8:00 PM<br />Sun: 10:00 AM – 6:00 PM',
    footerContact: 'Direct contact',
    footerQuoteLink: 'Quote destination wedding',
    footerInfo: 'Pages',
    footerCopy: '© 2026 Todo Florece Cancún. Multi-page redesign prototype.',
    footerLangNote: 'Available in Español · English',
    cartTitle: 'Your floral order',
    cartEmpty: 'You haven’t added any arrangements yet.',
    cartSubtotal: 'Subtotal',
    cartCheckout: 'Proceed to checkout →',
    cartWaQuick: 'Or quick-order via WhatsApp',
    checkoutBackShop: '← Back to shop',
    checkoutEyebrow: 'Secure checkout · Cancún & Riviera Maya',
    checkoutTitle: 'Checkout',
    checkoutEmptyTitle: 'Your cart is empty',
    checkoutEmptyText: 'Browse our seasonal collection and add an arrangement with a gift card before checking out.',
    coStep1Title: 'Sender & recipient',
    coSenderName: 'Your name *',
    coSenderPhone: 'Your WhatsApp or email *',
    coRecipientName: 'Recipient name *',
    coRecipientPhone: 'Recipient phone',
    coAddress: 'Delivery address or Resort + Room *',
    phCoAddress: 'Street, neighborhood, or resort name & room...',
    coStep2Title: 'Date, time window & area',
    coStep3Title: 'Payment method',
    payCardTitle: 'Credit or debit card',
    payCardSub: 'Visa · Mastercard · American Express',
    payPaypalSub: 'Ideal for USD or EUR payments',
    paySpeiTitle: 'Bank transfer (SPEI)',
    paySpeiSub: 'Account details sent on confirmation',
    payWaTitle: 'Confirm & pay via WhatsApp',
    payWaSub: 'Direct care with our studio',
    coSubmitBtn: 'Complete order',
    coSummaryTitle: 'Order summary',
    coPetalosToggle: 'Redeem 250 welcome Pétalos',
    coShippingLabel: 'Delivery',
    coShippingFree: 'Free (Cancún)',
    coPetalosDiscount: 'Pétalos Club (-250)',
    coTotalLabel: 'Total',
    receiptEyebrow: 'Order confirmed',
    receiptWaCta: 'Send receipt via WhatsApp',
    errRequired: 'This field is required.',
    quoteSuccess: 'Request received. We will reply within 24 hours with a tailored botanical proposal.',
    clubSuccess: 'You’re on the list. We will notify you as soon as the next workshop date opens.',
    clubError: 'Please enter a valid email address.',
    phContact: 'you@email.com / +1...',
    phVenue: 'e.g. Puerto Morelos, Playa del Carmen...',
    phNotes: 'Ivory & sage palette, organic tropical style...',
    phClubEmail: 'you@email.com',
    ariaOpenCart: 'Open cart',
    ariaCloseCart: 'Close cart',
    ariaOpenMenu: 'Open menu',
    ariaCloseMenu: 'Close menu',
    ariaCloseModal: 'Close dialog'
  }
};

function getTodayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

function loadState() {
  const fallback = {
    lang: 'es',
    currency: 'MXN',
    delivery: { date: getTodayIso(), window: '12:00 – 16:00', zone: 'cancun-centro' },
    cart: []
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      lang: parsed.lang === 'en' ? 'en' : 'es',
      currency: FX_RATES[parsed.currency] ? parsed.currency : 'MXN',
      delivery: {
        date: parsed.delivery?.date || getTodayIso(),
        window: parsed.delivery?.window || '12:00 – 16:00',
        zone: parsed.delivery?.zone || 'cancun-centro'
      },
      cart: Array.isArray(parsed.cart) ? parsed.cart : []
    };
  } catch {
    return fallback;
  }
}

const persisted = loadState();
const state = {
  ...persisted,
  filter: 'all',
  priceRange: 'all',
  search: '',
  blogFilter: 'all',
  activeProductId: null
};

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lang: state.lang,
        currency: state.currency,
        delivery: state.delivery,
        cart: state.cart
      })
    );
  } catch {
    // Ignore storage quota / private mode errors
  }
}

const pageType = document.body.dataset.page || 'home';

const dom = {
  catalogGrid: document.getElementById('catalogGrid'),
  catalogStatus: document.getElementById('catalogStatus'),
  searchInput: document.getElementById('searchInput'),
  priceFilter: document.getElementById('priceFilter'),
  deliveryDate: document.getElementById('deliveryDate'),
  deliveryWindow: document.getElementById('deliveryWindow'),
  deliveryZone: document.getElementById('deliveryZone'),
  deliveryZoneNote: document.getElementById('deliveryZoneNote'),
  cartCount: document.getElementById('cartCount'),
  cartItems: document.getElementById('cartItems'),
  cartDeliverySummary: document.getElementById('cartDeliverySummary'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartCheckoutBtn: document.getElementById('cartCheckoutBtn'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  cartDrawer: document.getElementById('cartDrawer'),
  openMenuBtn: document.getElementById('openMenuBtn'),
  closeMenuBtn: document.getElementById('closeMenuBtn'),
  openCartBtn: document.getElementById('openCartBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  productModal: document.getElementById('productModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  modalProductImg: document.getElementById('modalProductImg'),
  modalProductBadge: document.getElementById('modalProductBadge'),
  modalProductTitle: document.getElementById('modalProductTitle'),
  modalProductPrice: document.getElementById('modalProductPrice'),
  modalProductDesc: document.getElementById('modalProductDesc'),
  modalDeliverySummary: document.getElementById('modalDeliverySummary'),
  modalOrderForm: document.getElementById('modalOrderForm'),
  cardMessageInput: document.getElementById('cardMessageInput'),
  cardCharCount: document.getElementById('cardCharCount'),
  modalAddBtn: document.getElementById('modalAddBtn'),
  weddingQuoteForm: document.getElementById('weddingQuoteForm'),
  weddingWhatsAppBtn: document.getElementById('weddingWhatsAppBtn'),
  workshopsWhatsAppBtn: document.getElementById('workshopsWhatsAppBtn'),
  quoteFeedback: document.getElementById('quoteFeedback'),
  newsletterForm: document.getElementById('newsletterForm'),
  clubFeedback: document.getElementById('clubFeedback'),
  blogGrid: document.getElementById('blogGrid'),
  blogModal: document.getElementById('blogModal'),
  closeBlogModalBtn: document.getElementById('closeBlogModalBtn'),
  blogReaderMeta: document.getElementById('blogReaderMeta'),
  blogReaderTitle: document.getElementById('blogReaderTitle'),
  blogReaderBody: document.getElementById('blogReaderBody')
};

function t(key) {
  return I18N[state.lang][key] || key;
}

function formatPrice(mxn) {
  if (state.currency === 'USD') {
    const usd = Math.round(mxn / FX_RATES.USD);
    return `$${usd.toLocaleString('en-US')} USD`;
  }
  if (state.currency === 'EUR') {
    const eur = Math.round(mxn / FX_RATES.EUR);
    return `€${eur.toLocaleString('en-US')} EUR`;
  }
  return `$${mxn.toLocaleString('es-MX')} MXN`;
}

function getZoneLabel(zoneCode) {
  const map = {
    'cancun-centro': t('zoneCancunCentro'),
    'zona-hotelera': t('zoneHotelera'),
    'puerto-morelos': t('zonePuertoMorelos'),
    'playa-del-carmen': t('zonePlaya')
  };
  return map[zoneCode] || zoneCode;
}

function getDeliverySummaryText() {
  return `${state.delivery.date} · ${state.delivery.window} · ${getZoneLabel(state.delivery.zone)}`;
}

function syncToolbarButtons() {
  document.querySelectorAll('[data-lang]').forEach((b) => {
    const active = b.dataset.lang === state.lang;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-currency]').forEach((b) => {
    const active = b.dataset.currency === state.currency;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

function updateDeliveryNote() {
  const isRemote = state.delivery.zone === 'puerto-morelos' || state.delivery.zone === 'playa-del-carmen';
  if (dom.deliveryZoneNote) {
    dom.deliveryZoneNote.textContent = isRemote ? t('zoneNoteRemote') : t('zoneNoteCancun');
  }
  if (dom.modalDeliverySummary) {
    dom.modalDeliverySummary.textContent = `${t('modalDeliveryPrefix')} ${getDeliverySummaryText()}`;
  }
  if (dom.catalogGrid) renderCatalog();
  renderCart();
  if (typeof renderCheckout === 'function') renderCheckout();
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  const titleMap = {
    home: 'pageTitleHome',
    shop: 'pageTitleShop',
    weddings: 'pageTitleWeddings',
    workshops: 'pageTitleWorkshops',
    blog: 'pageTitleBlog',
    petalos: 'pageTitlePetalos',
    checkout: 'pageTitleCheckout',
    product: 'pageTitleProduct'
  };
  document.title = t(titleMap[pageType] || 'pageTitleHome');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key === 'heroTitle' || key === 'footerHours') {
      el.innerHTML = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });

  dom.openCartBtn?.setAttribute('aria-label', t('ariaOpenCart'));
  dom.closeCartBtn?.setAttribute('aria-label', t('ariaCloseCart'));
  dom.openMenuBtn?.setAttribute('aria-label', t('ariaOpenMenu'));
  dom.closeMenuBtn?.setAttribute('aria-label', t('ariaCloseMenu'));
  dom.closeModalBtn?.setAttribute('aria-label', t('ariaCloseModal'));
  dom.closeBlogModalBtn?.setAttribute('aria-label', t('ariaCloseModal'));

  if (dom.weddingWhatsAppBtn) {
    dom.weddingWhatsAppBtn.href = `https://wa.me/5219982404598?text=${encodeURIComponent(t('weddingWaText'))}`;
  }
  if (dom.workshopsWhatsAppBtn) {
    dom.workshopsWhatsAppBtn.href = `https://wa.me/5219982404598?text=${encodeURIComponent(t('workshopsWaText'))}`;
  }

  syncToolbarButtons();
  updateDeliveryNote();
  if (dom.blogGrid) renderBlog();
}

function renderSkeletons() {
  if (!dom.catalogGrid) return;
  dom.catalogGrid.setAttribute('aria-busy', 'true');
  dom.catalogGrid.innerHTML = Array.from({ length: 4 })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-box skeleton-box--media"></div>
        <div class="skeleton-box skeleton-box--line"></div>
        <div class="skeleton-box skeleton-box--short"></div>
      </div>`
    )
    .join('');
}

function renderCatalog() {
  if (!dom.catalogGrid) return;
  const isHomePreview = pageType === 'home';
  const query = state.search.trim().toLowerCase();

  let filtered = PRODUCTS.filter((p) => {
    const matchesCat = state.filter === 'all' || p.category === state.filter;
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.desc[state.lang].toLowerCase().includes(query);
    let matchesPrice = true;
    if (state.priceRange === 'low') matchesPrice = p.priceMxn <= 1500;
    if (state.priceRange === 'mid') matchesPrice = p.priceMxn > 1500 && p.priceMxn <= 3000;
    if (state.priceRange === 'high') matchesPrice = p.priceMxn > 3000;
    return matchesCat && matchesQuery && matchesPrice;
  });

  if (isHomePreview) {
    filtered = filtered.slice(0, 6);
  }

  dom.catalogGrid.setAttribute('aria-busy', 'false');

  if (filtered.length === 0) {
    dom.catalogGrid.innerHTML = `
      <div class="state-panel">
        <h3 class="state-panel__title">${t('emptyTitle')}</h3>
        <p class="state-panel__text">${t('emptyText')}</p>
        <button type="button" class="btn btn--outline" id="resetCatalogBtn">${t('emptyReset')}</button>
      </div>`;
    if (dom.catalogStatus) dom.catalogStatus.textContent = t('emptyTitle');
    document.getElementById('resetCatalogBtn')?.addEventListener('click', () => {
      state.filter = 'all';
      state.priceRange = 'all';
      state.search = '';
      if (dom.searchInput) dom.searchInput.value = '';
      if (dom.priceFilter) dom.priceFilter.value = 'all';
      updateFilterTabsUI();
      renderCatalog();
    });
    return;
  }

  dom.catalogGrid.innerHTML = filtered
    .map((p) => {
      const badgeHtml = p.badge
        ? `<span class="floral-badge ${p.inStock ? '' : 'floral-badge--soldout'}">${p.badge[state.lang]}</span>`
        : '';
      const productHref = `producto.html?id=${encodeURIComponent(p.id)}`;
      const actionHtml = p.inStock
        ? `<a href="${productHref}" class="btn btn--primary btn--sm">${t('viewProductCta')}</a>
           <button type="button" class="btn btn--ghost btn--sm" data-add-id="${p.id}">${t('addToCart')}</button>`
        : `<a href="${productHref}" class="btn btn--ghost btn--sm" style="grid-column: 1 / -1;">${t('soldOutAction')}</a>`;

      return `
        <article class="floral-item">
          <div class="floral-item__media">
            <a href="${productHref}" class="floral-item__media-btn" aria-label="${p.name}">
              <img src="${p.img}" alt="${p.name}" class="floral-item__img" loading="lazy" decoding="async" />
            </a>
            ${badgeHtml}
          </div>
          <div class="floral-item__body">
            <div class="floral-item__meta">
              <h3 class="floral-item__title"><a href="${productHref}">${p.name}</a></h3>
              <span class="floral-item__price">${formatPrice(p.priceMxn)}</span>
            </div>
            <p class="floral-item__desc">${p.desc[state.lang]}</p>
            <div class="floral-item__footer">${actionHtml}</div>
          </div>
        </article>`;
    })
    .join('');

  if (dom.catalogStatus) dom.catalogStatus.textContent = `${filtered.length}`;
}

function renderBlog() {
  if (!dom.blogGrid) return;
  const posts = BLOG_POSTS.filter((post) => state.blogFilter === 'all' || post.category === state.blogFilter);
  dom.blogGrid.innerHTML = posts
    .map(
      (post) => `
      <article class="blog-card">
        <div class="blog-card__body">
          <span class="meta-pill">${post.author} · ${post.date[state.lang]}</span>
          <h3 class="blog-card__title">${post.title[state.lang]}</h3>
          <p class="blog-card__excerpt">${post.excerpt[state.lang]}</p>
          <button type="button" class="btn btn--outline btn--sm" data-read-post="${post.id}">${t('blogReadMore')}</button>
        </div>
      </article>`
    )
    .join('');
}

function openBlogReader(id) {
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post || !dom.blogModal) return;
  dom.blogReaderMeta.textContent = `${post.author} · ${post.date[state.lang]}`;
  dom.blogReaderTitle.textContent = post.title[state.lang];
  dom.blogReaderBody.innerHTML = post.body[state.lang].map((para) => `<p>${para}</p>`).join('');
  dom.drawerBackdrop.hidden = false;
  dom.blogModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function updateFilterTabsUI() {
  document.querySelectorAll('.filter-tab[data-filter]').forEach((btn) => {
    const active = btn.dataset.filter === state.filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function renderCart() {
  if (!dom.cartCount || !dom.cartItems) return;
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  dom.cartCount.textContent = String(totalCount);
  if (dom.cartDeliverySummary) {
    dom.cartDeliverySummary.textContent = `${t('modalDeliveryPrefix')} ${getDeliverySummaryText()}`;
  }

  if (state.cart.length === 0) {
    dom.cartItems.innerHTML = `<p class="cart-empty">${t('cartEmpty')}</p>`;
    dom.cartSubtotal.textContent = formatPrice(0);
    dom.cartCheckoutBtn.setAttribute('aria-disabled', 'true');
    dom.cartCheckoutBtn.style.pointerEvents = 'none';
    dom.cartCheckoutBtn.style.opacity = '0.5';
    return;
  }

  let subtotalMxn = 0;
  const lines = [];

  dom.cartItems.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return '';
      subtotalMxn += product.priceMxn * entry.qty;
      const noteText = entry.cardMessage ? ` | ${t('cardLabelShort')}: "${entry.cardMessage}"` : '';
      lines.push(`${entry.qty}x ${product.name} (${formatPrice(product.priceMxn * entry.qty)})${noteText}`);
      const cardHtml = entry.cardMessage
        ? `<p class="cart-item__card-note">${t('cardLabelShort')}: “${entry.cardMessage.replace(/</g, '&lt;')}”</p>`
        : '';
      return `
        <div class="cart-item">
          <img src="${product.img}" alt="${product.name}" class="cart-item__img" />
          <div>
            <p class="cart-item__title">${product.name}</p>
            <p class="cart-item__price">${formatPrice(product.priceMxn)}</p>
            ${cardHtml}
          </div>
          <div class="cart-item__qty">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-qty-key="${entry.key}" aria-label="-">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-qty-key="${entry.key}" aria-label="+">+</button>
          </div>
        </div>`;
    })
    .join('');

  dom.cartSubtotal.textContent = formatPrice(subtotalMxn);
  const deliveryLine = getDeliverySummaryText();
  const msg =
    state.lang === 'es'
      ? `Hola Todo Florece, quiero confirmar mi pedido:\nEntrega: ${deliveryLine}\n${lines.join('\n')}\nSubtotal: ${formatPrice(subtotalMxn)}`
      : `Hello Todo Florece, I would like to confirm my floral order:\nDelivery: ${deliveryLine}\n${lines.join('\n')}\nSubtotal: ${formatPrice(subtotalMxn)}`;

  dom.cartCheckoutBtn.href = 'checkout.html';
  dom.cartCheckoutBtn.removeAttribute('target');
  dom.cartCheckoutBtn.removeAttribute('aria-disabled');
  dom.cartCheckoutBtn.style.pointerEvents = 'auto';
  dom.cartCheckoutBtn.style.opacity = '1';

  const quickWaEl = document.getElementById('cartWaQuickLink');
  if (quickWaEl) {
    quickWaEl.href = `https://wa.me/5219982404598?text=${encodeURIComponent(msg)}`;
    quickWaEl.hidden = false;
  }
}

function addToCart(id, btnEl, cardMessage = '') {
  const cleanNote = cardMessage.trim();
  const key = `${id}::${cleanNote}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ key, id, qty: 1, cardMessage: cleanNote });
  }
  saveState();
  renderCart();

  if (btnEl) {
    const original = t('addToCart');
    btnEl.textContent = t('addedFeedback');
    btnEl.disabled = true;
    setTimeout(() => {
      btnEl.textContent = original;
      btnEl.disabled = false;
    }, 900);
  }
}

function openProductModal(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product || !dom.productModal) return;
  state.activeProductId = id;
  dom.modalProductImg.src = product.img;
  dom.modalProductImg.alt = product.name;
  dom.modalProductBadge.textContent = product.badge ? product.badge[state.lang] : t('catalogEyebrow');
  dom.modalProductTitle.textContent = product.name;
  dom.modalProductPrice.textContent = formatPrice(product.priceMxn);
  dom.modalProductDesc.textContent = product.desc[state.lang];
  dom.modalDeliverySummary.textContent = `${t('modalDeliveryPrefix')} ${getDeliverySummaryText()}`;
  dom.cardMessageInput.value = '';
  dom.cardCharCount.textContent = '0 / 220';
  dom.modalAddBtn.disabled = !product.inStock;
  dom.modalAddBtn.textContent = product.inStock ? t('modalAddToOrder') : t('soldOutAction');

  dom.drawerBackdrop.hidden = false;
  dom.productModal.hidden = false;
  document.body.style.overflow = 'hidden';
  dom.cardMessageInput.focus();
}

function openDrawer(drawerEl, triggerBtn) {
  if (!drawerEl) return;
  dom.drawerBackdrop.hidden = false;
  drawerEl.hidden = false;
  triggerBtn?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawers() {
  if (dom.drawerBackdrop) dom.drawerBackdrop.hidden = true;
  if (dom.mobileDrawer) dom.mobileDrawer.hidden = true;
  if (dom.cartDrawer) dom.cartDrawer.hidden = true;
  if (dom.productModal) dom.productModal.hidden = true;
  if (dom.blogModal) dom.blogModal.hidden = true;
  if (document.getElementById('authModal')) document.getElementById('authModal').hidden = true;
  dom.openMenuBtn?.setAttribute('aria-expanded', 'false');
  dom.openCartBtn?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ---------- Event Listeners ---------- */
document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    saveState();
    applyTranslations();
    updatePetalosCalc();
    renderCheckout();
    renderProductDetail();
  });
});

document.querySelectorAll('[data-currency]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.currency = btn.dataset.currency;
    saveState();
    syncToolbarButtons();
    if (dom.catalogGrid) renderCatalog();
    renderCart();
    updatePetalosCalc();
    renderCheckout();
    renderProductDetail();
  });
});

document.querySelectorAll('.filter-tab[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    updateFilterTabsUI();
    renderSkeletons();
    setTimeout(() => {
      renderCatalog();
      if (dom.catalogGrid) {
        const stickyH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sticky-offset')) || 110;
        const toolbarH = document.querySelector('.catalog-toolbar--sticky')?.offsetHeight || 136;
        const gridTop = dom.catalogGrid.getBoundingClientRect().top + window.scrollY;
        const targetY = Math.max(0, gridTop - stickyH - toolbarH - 20);
        if (window.scrollY > targetY) {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }
    }, 150);
  });
});

document.querySelectorAll('.filter-tab[data-blog-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.blogFilter = btn.dataset.blogFilter;
    document.querySelectorAll('.filter-tab[data-blog-filter]').forEach((b) => {
      const active = b.dataset.blogFilter === state.blogFilter;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderBlog();
  });
});

dom.priceFilter?.addEventListener('change', (e) => {
  state.priceRange = e.target.value;
  renderCatalog();
});

dom.searchInput?.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCatalog();
});

if (dom.deliveryDate) {
  dom.deliveryDate.value = state.delivery.date;
  dom.deliveryDate.min = getTodayIso();
  dom.deliveryDate.addEventListener('change', (e) => {
    state.delivery.date = e.target.value || getTodayIso();
    saveState();
    updateDeliveryNote();
  });
}

if (dom.deliveryWindow) {
  dom.deliveryWindow.value = state.delivery.window;
  dom.deliveryWindow.addEventListener('change', (e) => {
    state.delivery.window = e.target.value;
    saveState();
    updateDeliveryNote();
  });
}

if (dom.deliveryZone) {
  dom.deliveryZone.value = state.delivery.zone;
  dom.deliveryZone.addEventListener('change', (e) => {
    state.delivery.zone = e.target.value;
    saveState();
    updateDeliveryNote();
  });
}

dom.catalogGrid?.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open-id]');
  if (openBtn) {
    openProductModal(openBtn.dataset.openId);
    return;
  }
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    addToCart(addBtn.dataset.addId, addBtn);
  }
});

dom.blogGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-read-post]');
  if (btn) openBlogReader(btn.dataset.readPost);
});

dom.cardMessageInput?.addEventListener('input', (e) => {
  dom.cardCharCount.textContent = `${e.target.value.length} / 220`;
});

dom.modalOrderForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.activeProductId) return;
  addToCart(state.activeProductId, null, dom.cardMessageInput.value);
  closeDrawers();
  openDrawer(dom.cartDrawer, dom.openCartBtn);
});

dom.closeModalBtn?.addEventListener('click', closeDrawers);
dom.closeBlogModalBtn?.addEventListener('click', closeDrawers);

dom.cartItems?.addEventListener('click', (e) => {
  const qtyBtn = e.target.closest('[data-qty-key]');
  if (!qtyBtn) return;
  const key = qtyBtn.dataset.qtyKey;
  const delta = Number(qtyBtn.dataset.qtyDelta);
  const entry = state.cart.find((item) => item.key === key);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((item) => item.key !== key);
  }
  saveState();
  renderCart();
});

dom.openMenuBtn?.addEventListener('click', () => openDrawer(dom.mobileDrawer, dom.openMenuBtn));
dom.closeMenuBtn?.addEventListener('click', closeDrawers);
dom.openCartBtn?.addEventListener('click', () => openDrawer(dom.cartDrawer, dom.openCartBtn));
dom.closeCartBtn?.addEventListener('click', closeDrawers);
dom.drawerBackdrop?.addEventListener('click', closeDrawers);

document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta').forEach((link) => {
  link.addEventListener('click', closeDrawers);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawers();
});

dom.weddingQuoteForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('qName').value.trim();
  const contact = document.getElementById('qEmail').value.trim();
  const date = document.getElementById('qDate').value.trim();

  document.getElementById('errName').textContent = name ? '' : t('errRequired');
  document.getElementById('errContact').textContent = contact ? '' : t('errRequired');
  document.getElementById('errDate').textContent = date ? '' : t('errRequired');

  if (!name || !contact || !date) {
    dom.quoteFeedback.hidden = true;
    return;
  }

  dom.quoteFeedback.textContent = t('quoteSuccess');
  dom.quoteFeedback.className = 'form-feedback form-feedback--success';
  dom.quoteFeedback.hidden = false;
  dom.weddingQuoteForm.reset();
});

dom.newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('clubEmail').value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!valid) {
    dom.clubFeedback.textContent = t('clubError');
    dom.clubFeedback.style.color = 'var(--danger)';
    return;
  }
  dom.clubFeedback.textContent = t('clubSuccess');
  dom.clubFeedback.style.color = 'var(--success)';
  dom.newsletterForm.reset();
});

/* ---------- Dynamic Sticky Offset (Zero gap/overlap below sticky-chrome) ---------- */
const stickyChromeEl = document.querySelector('.sticky-chrome');
function syncStickyOffset() {
  if (!stickyChromeEl) return;
  const h = Math.ceil(stickyChromeEl.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--sticky-offset', `${h}px`);
}
syncStickyOffset();
window.addEventListener('resize', syncStickyOffset, { passive: true });
if ('ResizeObserver' in window && stickyChromeEl) {
  new ResizeObserver(syncStickyOffset).observe(stickyChromeEl);
}

/* ---------- Motion Observers ---------- */
const heroSkyEl = document.getElementById('heroSky');
const watercolorStageEl = document.getElementById('watercolorStage');

if ('IntersectionObserver' in window) {
  if (heroSkyEl) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroSkyEl.classList.toggle('is-paused', !entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    heroObs.observe(heroSkyEl);
  }

  if (watercolorStageEl) {
    const wcObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            watercolorStageEl.classList.add('is-bloomed');
            wcObs.unobserve(watercolorStageEl);
          }
        });
      },
      { threshold: 0.2 }
    );
    wcObs.observe(watercolorStageEl);
  }
} else if (watercolorStageEl) {
  watercolorStageEl.classList.add('is-bloomed');
}

/* ---------- Interactive Pétalos Calculator & Demo Member Auth ---------- */
const petalosRangeEl = document.getElementById('petalosRange');
const petalosSpendOut = document.getElementById('petalosSpendOut');
const petalosPointsOut = document.getElementById('petalosPointsOut');
const petalosDiscountOut = document.getElementById('petalosDiscountOut');
const authModalEl = document.getElementById('authModal');
const closeAuthModalBtn = document.getElementById('closeAuthModalBtn');
const authEmailForm = document.getElementById('authEmailForm');
const openAuthBtnHero = document.getElementById('openAuthBtnHero');
const memberStatusPill = document.getElementById('memberStatusPill');
const petalosAuthBox = document.getElementById('petalosAuthBox');
const memberCardActive = document.getElementById('memberCardActive');
const memberHelloText = document.getElementById('memberHelloText');
const memberBalanceText = document.getElementById('memberBalanceText');
const logoutMemberBtn = document.getElementById('logoutMemberBtn');

function getDemoMember() {
  try {
    return JSON.parse(localStorage.getItem('tf_member_v1') || 'null');
  } catch {
    return null;
  }
}

function setDemoMember(member) {
  try {
    if (member) localStorage.setItem('tf_member_v1', JSON.stringify(member));
    else localStorage.removeItem('tf_member_v1');
  } catch {
    // ignore
  }
  renderMemberUI();
}

function renderMemberUI() {
  const member = getDemoMember();
  if (!petalosAuthBox || !memberCardActive) return;
  if (member) {
    petalosAuthBox.hidden = true;
    memberCardActive.hidden = false;
    if (openAuthBtnHero) openAuthBtnHero.hidden = true;
    if (memberStatusPill) {
      memberStatusPill.hidden = false;
      memberStatusPill.textContent = `${member.name} · 250 Pétalos (${formatPrice(25)})`;
    }
    if (memberHelloText) memberHelloText.textContent = `${t('memberHello')}, ${member.name}!`;
    if (memberBalanceText) memberBalanceText.textContent = `${t('memberBalanceLabel')} (${formatPrice(25)})`;
  } else {
    petalosAuthBox.hidden = false;
    memberCardActive.hidden = true;
    if (openAuthBtnHero) openAuthBtnHero.hidden = false;
    if (memberStatusPill) memberStatusPill.hidden = true;
  }
}

document.querySelectorAll('[data-open-auth]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!authModalEl) return;
    dom.drawerBackdrop.hidden = false;
    authModalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

closeAuthModalBtn?.addEventListener('click', closeDrawers);

document.querySelectorAll('[data-social-login]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const provider = btn.dataset.socialLogin;
    setDemoMember({ name: provider === 'Google' ? 'Sofía (Google)' : 'Sofía (Facebook)', provider });
    closeDrawers();
  });
});

authEmailForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameVal = document.getElementById('authNameInput')?.value.trim() || 'Miembro';
  const emailVal = document.getElementById('authEmailInput')?.value.trim() || '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) return;
  setDemoMember({ name: nameVal, email: emailVal });
  authEmailForm.reset();
  closeDrawers();
});

logoutMemberBtn?.addEventListener('click', () => setDemoMember(null));

function updatePetalosCalc() {
  if (!petalosRangeEl) return;
  const spendMxn = Number(petalosRangeEl.value) || 2500;
  const points = spendMxn;
  const discountMxn = Math.round(points / 10);
  if (petalosSpendOut) petalosSpendOut.textContent = formatPrice(spendMxn);
  if (petalosPointsOut) petalosPointsOut.textContent = `${points.toLocaleString('es-MX')} Pétalos`;
  if (petalosDiscountOut) petalosDiscountOut.textContent = `${t('petalosCalcValuePrefix')} ${formatPrice(discountMxn)}`;
  renderMemberUI();
}

petalosRangeEl?.addEventListener('input', updatePetalosCalc);

/* ---------- Checkout Page Logic ---------- */
const SHIPPING_BY_ZONE = {
  'cancun-centro': 0,
  'zona-hotelera': 150,
  'puerto-morelos': 350,
  'playa-del-carmen': 650
};

function renderCheckout() {
  const layoutEl = document.getElementById('checkoutLayout');
  const emptyEl = document.getElementById('checkoutEmptyState');
  const successEl = document.getElementById('checkoutSuccessState');
  if (!layoutEl || !emptyEl) return;
  if (successEl && !successEl.hidden) return;

  if (state.cart.length === 0) {
    layoutEl.hidden = true;
    emptyEl.hidden = false;
    return;
  }

  layoutEl.hidden = false;
  emptyEl.hidden = true;

  const itemsListEl = document.getElementById('coItemsList');
  const applyPetalosEl = document.getElementById('coApplyPetalos');
  const discountRowEl = document.getElementById('coDiscountRow');
  const hintEl = document.getElementById('coPetalosValueHint');
  const earnEl = document.getElementById('coPetalosEarnText');

  let subtotalMxn = 0;
  itemsListEl.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return '';
      subtotalMxn += product.priceMxn * entry.qty;
      const cardLine = entry.cardMessage
        ? `<p class="co-item__meta">${t('cardLabelShort')}: “${entry.cardMessage.replace(/</g, '&lt;')}”</p>`
        : '';
      return `
        <div class="co-item">
          <img src="${product.img}" alt="${product.name}" />
          <div>
            <p class="co-item__name">${entry.qty}× ${product.name}</p>
            ${cardLine}
          </div>
          <span class="co-item__price">${formatPrice(product.priceMxn * entry.qty)}</span>
        </div>`;
    })
    .join('');

  const shippingMxn = SHIPPING_BY_ZONE[state.delivery.zone] ?? 0;
  const discountMxn = applyPetalosEl?.checked ? 25 : 0;
  const totalMxn = Math.max(0, subtotalMxn + shippingMxn - discountMxn);

  document.getElementById('coSubtotal').textContent = formatPrice(subtotalMxn);
  document.getElementById('coShipping').textContent = shippingMxn === 0 ? t('coShippingFree') : formatPrice(shippingMxn);
  if (discountRowEl) discountRowEl.hidden = discountMxn === 0;
  document.getElementById('coDiscount').textContent = `-${formatPrice(discountMxn)}`;
  document.getElementById('coTotal').textContent = formatPrice(totalMxn);

  if (hintEl) {
    hintEl.textContent =
      state.lang === 'es'
        ? `Descuento inmediato: -${formatPrice(25)}`
        : `Instant discount: -${formatPrice(25)}`;
  }
  if (earnEl) {
    earnEl.textContent =
      state.lang === 'es'
        ? `Con este pedido acumulas +${subtotalMxn.toLocaleString('es-MX')} Pétalos`
        : `You’ll earn +${subtotalMxn.toLocaleString('en-US')} Pétalos on this order`;
  }
}

document.getElementById('coApplyPetalos')?.addEventListener('change', renderCheckout);

document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const sender = document.getElementById('coSenderName').value.trim();
  const phone = document.getElementById('coSenderPhone').value.trim();
  const recipient = document.getElementById('coRecipientName').value.trim();
  const address = document.getElementById('coAddress').value.trim();

  document.getElementById('errCoSender').textContent = sender ? '' : t('errRequired');
  document.getElementById('errCoPhone').textContent = phone ? '' : t('errRequired');
  document.getElementById('errCoRecipient').textContent = recipient ? '' : t('errRequired');
  document.getElementById('errCoAddress').textContent = address ? '' : t('errRequired');

  if (!sender || !phone || !recipient || !address) return;

  const orderNo = `TF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const totalText = document.getElementById('coTotal').textContent;
  const deliveryText = getDeliverySummaryText();

  document.getElementById('checkoutLayout').hidden = true;
  document.getElementById('checkoutSuccessState').hidden = false;
  document.getElementById('receiptTitle').textContent =
    state.lang === 'es' ? `¡Gracias, ${sender}!` : `Thank you, ${sender}!`;
  document.getElementById('receiptOrderNumber').textContent =
    state.lang === 'es' ? `Folio #${orderNo} · Total ${totalText}` : `Order #${orderNo} · Total ${totalText}`;
  document.getElementById('receiptSummaryText').textContent =
    state.lang === 'es'
      ? `Entregaremos a ${recipient} en ${address} (${deliveryText}). Te enviaremos foto y confirmación por WhatsApp.`
      : `We will deliver to ${recipient} at ${address} (${deliveryText}). You’ll receive photo confirmation via WhatsApp.`;

  const waSummary =
    state.lang === 'es'
      ? `Hola Todo Florece, confirmé mi pedido #${orderNo} (${totalText}) para ${recipient} en ${address} · ${deliveryText}.`
      : `Hello Todo Florece, I confirmed order #${orderNo} (${totalText}) for ${recipient} at ${address} · ${deliveryText}.`;
  document.getElementById('receiptWaBtn').href = `https://wa.me/5219982404598?text=${encodeURIComponent(waSummary)}`;

  state.cart = [];
  saveState();
  renderCart();
});

/* ---------- Dedicated Product Detail Page (producto.html) ---------- */
let pdQty = 1;

function getCurrentProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

function renderProductDetail() {
  if (pageType !== 'product') return;
  const product = getCurrentProduct();
  document.title = `${product.name} | Todo Florece`;

  const imgEl = document.getElementById('pdImg');
  const badgeEl = document.getElementById('pdBadge');
  const crumbEl = document.getElementById('pdBreadcrumbName');
  const titleEl = document.getElementById('pdTitle');
  const priceEl = document.getElementById('pdPrice');
  const petalosEl = document.getElementById('pdPetalosHint');
  const descEl = document.getElementById('pdDesc');
  const inStockBox = document.getElementById('pdpInStockActions');
  const soldOutBox = document.getElementById('pdpSoldOutActions');
  const waBtn = document.getElementById('pdCustomWaBtn');
  const relatedEl = document.getElementById('pdRelatedGrid');
  const thumbsEl = document.getElementById('pdThumbs');
  const deliveryAccEl = document.getElementById('pdDeliveryAccordionText');

  if (imgEl) {
    imgEl.src = product.img;
    imgEl.alt = product.name;
  }
  if (thumbsEl) {
    const gallery = Array.isArray(product.gallery) && product.gallery.length > 1 ? product.gallery : [];
    if (gallery.length > 1) {
      thumbsEl.hidden = false;
      thumbsEl.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" class="pdp-thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${src}" aria-label="${product.name} ${idx + 1}">
            <img src="${src}" alt="${product.name} ${idx + 1}" />
          </button>`
        )
        .join('');
    } else {
      thumbsEl.hidden = true;
      thumbsEl.innerHTML = '';
    }
  }
  if (deliveryAccEl) {
    deliveryAccEl.textContent = product.deliveryAccordion
      ? product.deliveryAccordion[state.lang]
      : t('pdpAccDeliveryDefault');
  }
  const pageUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`${product.name} — Todo Florece Cancún ${window.location.href}`);
  const shareWa = document.getElementById('shareWa');
  const sharePin = document.getElementById('sharePin');
  const shareFb = document.getElementById('shareFb');
  const shareX = document.getElementById('shareX');
  if (shareWa) shareWa.href = `https://api.whatsapp.com/send?text=${shareText}`;
  if (sharePin) sharePin.href = `https://pinterest.com/pin/create/button/?url=${pageUrl}&media=${encodeURIComponent(product.img)}&description=${encodeURIComponent(product.name)}`;
  if (shareFb) shareFb.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
  if (shareX) shareX.href = `https://twitter.com/intent/tweet?text=${shareText}`;
  syncFavButtons(product.id);
  if (crumbEl) crumbEl.textContent = product.name;
  if (titleEl) titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = formatPrice(product.priceMxn);
  if (petalosEl) {
    petalosEl.textContent =
      state.lang === 'es'
        ? `+${product.priceMxn.toLocaleString('es-MX')} Pétalos`
        : `+${product.priceMxn.toLocaleString('en-US')} Pétalos`;
  }
  if (descEl) descEl.textContent = product.desc[state.lang];
  if (badgeEl) {
    if (product.badge) {
      badgeEl.hidden = false;
      badgeEl.textContent = product.badge[state.lang];
      badgeEl.className = `floral-badge ${product.inStock ? '' : 'floral-badge--soldout'}`;
    } else {
      badgeEl.hidden = true;
    }
  }
  if (inStockBox && soldOutBox) {
    inStockBox.hidden = !product.inStock;
    soldOutBox.hidden = product.inStock;
  }
  if (waBtn) {
    const waText =
      state.lang === 'es'
        ? `Hola Todo Florece, me interesa encargar ${product.name} para ${getDeliverySummaryText()}`
        : `Hello Todo Florece, I would like to custom-order ${product.name} for ${getDeliverySummaryText()}`;
    waBtn.href = `https://wa.me/5219982404598?text=${encodeURIComponent(waText)}`;
  }

  if (relatedEl) {
    const related = PRODUCTS.filter((p) => p.id !== product.id && p.inStock).slice(0, 4);
    relatedEl.innerHTML = related
      .map(
        (p) => `
        <article class="floral-item">
          <div class="floral-item__media">
            <a href="producto.html?id=${encodeURIComponent(p.id)}" class="floral-item__media-btn" aria-label="${p.name}">
              <img src="${p.img}" alt="${p.name}" class="floral-item__img" loading="lazy" />
            </a>
          </div>
          <div class="floral-item__body">
            <div class="floral-item__meta">
              <h3 class="floral-item__title"><a href="producto.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3>
              <span class="floral-item__price">${formatPrice(p.priceMxn)}</span>
            </div>
            <div class="floral-item__footer">
              <a href="producto.html?id=${encodeURIComponent(p.id)}" class="btn btn--primary btn--sm" style="grid-column: 1 / -1;">${t('viewProductCta')}</a>
            </div>
          </div>
        </article>`
      )
      .join('');
  }
}

function getFavs() {
  try {
    return JSON.parse(localStorage.getItem('tf_favs_v1') || '[]');
  } catch {
    return [];
  }
}

function toggleFav(id) {
  const favs = getFavs();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
  try {
    localStorage.setItem('tf_favs_v1', JSON.stringify(next));
  } catch {
    // ignore
  }
  syncFavButtons(id);
}

function syncFavButtons(id) {
  const isFav = getFavs().includes(id);
  ['pdFavBtn', 'pdFavBtnSoldOut'].forEach((btnId) => {
    const el = document.getElementById(btnId);
    if (!el) return;
    el.classList.toggle('is-fav', isFav);
    el.setAttribute('aria-pressed', String(isFav));
  });
}

document.getElementById('pdThumbs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-thumb-src]');
  if (!btn) return;
  const imgEl = document.getElementById('pdImg');
  if (imgEl) imgEl.src = btn.dataset.thumbSrc;
  document.querySelectorAll('.pdp-thumb').forEach((tEl) => tEl.classList.toggle('is-active', tEl === btn));
});

['pdFavBtn', 'pdFavBtnSoldOut'].forEach((btnId) => {
  document.getElementById(btnId)?.addEventListener('click', () => {
    toggleFav(getCurrentProduct().id);
  });
});

const pdCardInput = document.getElementById('pdCardInput');
const pdCharCount = document.getElementById('pdCharCount');
const pdQtyVal = document.getElementById('pdQtyVal');

pdCardInput?.addEventListener('input', (e) => {
  if (pdCharCount) pdCharCount.textContent = `${e.target.value.length} / 220`;
});

document.getElementById('pdQtyMinus')?.addEventListener('click', () => {
  pdQty = Math.max(1, pdQty - 1);
  if (pdQtyVal) pdQtyVal.textContent = String(pdQty);
});

document.getElementById('pdQtyPlus')?.addEventListener('click', () => {
  pdQty = Math.min(10, pdQty + 1);
  if (pdQtyVal) pdQtyVal.textContent = String(pdQty);
});

function addCurrentProductToCart() {
  const product = getCurrentProduct();
  const note = pdCardInput?.value.trim() || '';
  const key = `${product.id}::${note}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += pdQty;
  } else {
    state.cart.push({ key, id: product.id, qty: pdQty, cardMessage: note });
  }
  saveState();
  renderCart();
}

document.getElementById('pdpForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  addCurrentProductToCart();
  openDrawer(dom.cartDrawer, dom.openCartBtn);
});

document.getElementById('pdBuyNowBtn')?.addEventListener('click', () => {
  addCurrentProductToCart();
  window.location.href = 'checkout.html';
});

/* ---------- Initial Render ---------- */
applyTranslations();
updatePetalosCalc();
renderMemberUI();
renderCheckout();
renderProductDetail();
if (dom.catalogGrid) {
  renderSkeletons();
  setTimeout(renderCatalog, 160);
}
if (dom.blogGrid) {
  renderBlog();
}
renderCart();
