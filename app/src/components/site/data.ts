// Catalog data for the Meridiana summer collection. The label is fictional, so
// names, materials, prices and specs are invented content, kept plausible and
// internally consistent (see app/design-brief.md, "Copy rules honored").
//
// This is the site's content, not a stand-in for a database: a twelve-piece
// seasonal catalog is static by nature, so it is server-rendered from here and
// filtered in the route rather than fetched.

export const CATEGORIES = ["Ropa", "Accesorios"] as const;
export const MATERIALS = ["Lino", "Algodón", "Rafia", "Acetato", "Cuero"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Material = (typeof MATERIALS)[number];

export type Product = {
  slug: string;
  ref: string;
  name: string;
  category: Category;
  material: Material;
  materialDetail: string;
  price: number;
  image: string;
  alt: string;
  detailImage: string;
  detailAlt: string;
  /** One line for the catalog card and the meta description. */
  summary: string;
  /** Two short paragraphs for the product page. */
  body: [string, string];
  sizes: string[];
  care: string[];
  /** Which hour of the meridian rail this piece belongs to. */
  hour: string;
};

export const products: Product[] = [
  {
    slug: "camisa-poniente",
    ref: "01",
    name: "Camisa Poniente",
    category: "Ropa",
    material: "Lino",
    materialDetail: "Lino lavado, 165 g",
    price: 95,
    image: "/assets/producto-camisa.webp",
    alt: "Camisa de lino lavado color hueso, doblada sobre un muro de cal",
    detailImage: "/assets/detalle-camisa.webp",
    detailAlt: "Macro del cuello y la costura de la camisa de lino",
    summary: "Cuello camisero abierto y caída suelta, en lino lavado a la piedra.",
    body: [
      "El lino se lava a la piedra antes de cortar, así que la camisa llega ya blanda y no encoge después. El cuerpo es amplio sin llegar a ser oversize.",
      "Cae recta desde el hombro y deja pasar el aire. A partir del segundo verano la trama se abre un poco más y mejora.",
    ],
    sizes: ["S", "M", "L", "XL"],
    care: ["Lavar a 30 grados", "No usar secadora", "Plancha templada"],
    hour: "09:40",
  },
  {
    slug: "pantalon-meridiano",
    ref: "02",
    name: "Pantalón Meridiano",
    category: "Ropa",
    material: "Algodón",
    materialDetail: "Algodón ligero, 190 g",
    price: 110,
    image: "/assets/producto-pantalon.webp",
    alt: "Pantalón de algodón ligero color tiza, doblado sobre un muro de cal",
    detailImage: "/assets/detalle-pantalon.webp",
    detailAlt: "Macro de la cintura y el cordón del pantalón de algodón",
    summary: "Cintura de cordón y pernera recta, en algodón de fibra larga.",
    body: [
      "Cintura elástica con cordón plano, sin botón ni cremallera. La pernera baja recta y se queda a la altura del tobillo.",
      "El algodón es de fibra larga, hilado fino y tejido tupido, así que aguanta el uso diario sin transparentar.",
    ],
    sizes: ["S", "M", "L", "XL"],
    care: ["Lavar a 30 grados", "Secar en horizontal", "Plancha templada"],
    hour: "09:40",
  },
  {
    slug: "camiseta-umbra",
    ref: "03",
    name: "Camiseta Umbra",
    category: "Ropa",
    material: "Algodón",
    materialDetail: "Punto de algodón, 210 g",
    price: 55,
    image: "/assets/producto-camiseta.webp",
    alt: "Camiseta de punto de algodón sin teñir, doblada sobre un muro de cal",
    detailImage: "/assets/detalle-camiseta.webp",
    detailAlt: "Macro del punto y el remate del cuello de la camiseta",
    summary: "Punto grueso sin teñir, con el cuello reforzado hombro a hombro.",
    body: [
      "Punto de 210 gramos, más cuerpo que una camiseta corriente. El cuello lleva una cinta que va de hombro a hombro y evita que se deforme.",
      "Sin teñir, así que el tono es el del algodón crudo y cambia ligeramente entre lotes.",
    ],
    sizes: ["S", "M", "L", "XL"],
    care: ["Lavar a 30 grados", "No usar secadora", "No usar lejía"],
    hour: "16:20",
  },
  {
    slug: "vestido-anima",
    ref: "04",
    name: "Vestido Ánima",
    category: "Ropa",
    material: "Lino",
    materialDetail: "Lino lavado, 150 g",
    price: 145,
    image: "/assets/producto-vestido.webp",
    alt: "Vestido largo de lino lavado sin teñir, doblado sobre un muro de cal",
    detailImage: "/assets/detalle-vestido.webp",
    detailAlt: "Macro del bajo y la costura lateral del vestido de lino",
    summary: "Largo hasta el tobillo, sin marcar cintura, en lino de 150 gramos.",
    body: [
      "Un solo volumen desde el hombro hasta el tobillo, sin costura de cintura. El lino es el más ligero de la colección y se mueve con el aire.",
      "Las sisas van bajas para que el brazo quede libre y la tela no se pegue en las horas de más calor.",
    ],
    sizes: ["XS", "S", "M", "L"],
    care: ["Lavar a 30 grados", "No usar secadora", "Plancha templada"],
    hour: "12:00",
  },
  {
    slug: "pantalon-solano",
    ref: "05",
    name: "Pantalón Corto Solano",
    category: "Ropa",
    material: "Algodón",
    materialDetail: "Algodón ligero, 190 g",
    price: 78,
    image: "/assets/producto-corto.webp",
    alt: "Pantalón corto de algodón color tiza, doblado sobre un muro de cal",
    detailImage: "/assets/detalle-corto.webp",
    detailAlt: "Macro del dobladillo y el bolsillo del pantalón corto",
    summary: "El Meridiano cortado por encima de la rodilla, mismo algodón.",
    body: [
      "Es el Pantalón Meridiano cortado a 46 centímetros de tiro, con la misma cintura de cordón y el mismo algodón.",
      "El dobladillo va cosido doble para que el bajo no se enrolle después de unos cuantos lavados.",
    ],
    sizes: ["S", "M", "L", "XL"],
    care: ["Lavar a 30 grados", "Secar en horizontal", "Plancha templada"],
    hour: "16:20",
  },
  {
    slug: "camisa-levante",
    ref: "06",
    name: "Camisa Levante",
    category: "Ropa",
    material: "Lino",
    materialDetail: "Lino lavado, 165 g",
    price: 98,
    image: "/assets/producto-levante.webp",
    alt: "Camisa de lino lavado azul grisáceo, doblada sobre un muro de cal",
    detailImage: "/assets/detalle-levante.webp",
    detailAlt: "Macro del puño y el botón de la camisa Levante",
    summary: "La Poniente de manga larga, teñida en un azul grisáceo apagado.",
    body: [
      "Mismo patrón que la Camisa Poniente, con manga larga y puño de un botón que se remanga bien.",
      "El tinte es un azul grisáceo bajo, tomado del color que coge la cal a última hora de la tarde.",
    ],
    sizes: ["S", "M", "L", "XL"],
    care: ["Lavar a 30 grados", "No usar secadora", "Lavar con tonos similares"],
    hour: "19:10",
  },
  {
    slug: "sombrero-gnomon",
    ref: "07",
    name: "Sombrero Gnomon",
    category: "Accesorios",
    material: "Rafia",
    materialDetail: "Rafia trenzada a mano",
    price: 68,
    image: "/assets/producto-sombrero.webp",
    alt: "Sombrero de rafia trenzada de ala ancha sobre un muro de cal",
    detailImage: "/assets/detalle-sombrero.webp",
    detailAlt: "Macro del trenzado de rafia del ala del sombrero",
    summary: "Ala de diez centímetros, trenzado a mano en un taller de Almería.",
    body: [
      "La rafia se trenza a mano en un taller de Almería, ala por ala. Cada sombrero tarda dos días y ninguno sale igual al anterior.",
      "El ala mide diez centímetros, suficiente para dejar la cara entera en sombra al mediodía. La copa lleva una cinta interior de algodón.",
    ],
    sizes: ["Talla única"],
    care: ["Guardar del revés", "No mojar", "Cepillar en seco"],
    hour: "12:00",
  },
  {
    slug: "gafas-solsticio",
    ref: "08",
    name: "Gafas Solsticio",
    category: "Accesorios",
    material: "Acetato",
    materialDetail: "Acetato, lente categoría 3",
    price: 120,
    image: "/assets/producto-gafas.webp",
    alt: "Gafas de sol de acetato transparente con lentes azules",
    detailImage: "/assets/detalle-gafas.webp",
    detailAlt: "Macro de la bisagra y la varilla de acetato de las gafas",
    summary: "Montura de acetato transparente y lente azul de categoría 3.",
    body: [
      "Montura de acetato pulido a mano, transparente, para que se vea la bisagra metálica embutida dentro de la varilla.",
      "La lente es categoría 3: la que corresponde al sol de verano, no a un día nublado.",
    ],
    sizes: ["Talla única"],
    care: ["Guardar en su funda", "Limpiar con paño de microfibra", "No dejar al sol"],
    hour: "19:10",
  },
  {
    slug: "bolso-salina",
    ref: "09",
    name: "Bolso Salina",
    category: "Accesorios",
    material: "Algodón",
    materialDetail: "Red de algodón sin teñir",
    price: 85,
    image: "/assets/producto-bolso.webp",
    alt: "Bolso de red de algodón sin teñir sobre un muro de cal",
    detailImage: "/assets/detalle-bolso.webp",
    detailAlt: "Macro del nudo y el asa del bolso de red",
    summary: "Red de algodón anudada, se estira hasta doce kilos y se pliega en nada.",
    body: [
      "Red anudada de algodón sin teñir. Vacío cabe en un bolsillo; lleno aguanta doce kilos sin quejarse.",
      "Las asas van reforzadas con una trenza doble, que es por donde este tipo de bolso siempre acaba cediendo.",
    ],
    sizes: ["Talla única"],
    care: ["Lavar a mano", "Secar en horizontal", "No usar secadora"],
    hour: "16:20",
  },
  {
    slug: "sandalia-anfora",
    ref: "10",
    name: "Sandalia Ánfora",
    category: "Accesorios",
    material: "Cuero",
    materialDetail: "Cuero de curtición vegetal",
    price: 105,
    image: "/assets/producto-sandalia.webp",
    alt: "Par de sandalias planas de cuero natural sobre un muro de cal",
    detailImage: "/assets/detalle-sandalia.webp",
    detailAlt: "Macro de la tira y la costura de la sandalia de cuero",
    summary: "Dos tiras anchas y suela plana, en cuero de curtición vegetal.",
    body: [
      "Curtición vegetal, sin cromo. El cuero empieza claro y se va oscureciendo con el uso hasta quedar del color de la miel.",
      "Dos tiras anchas y nada más. La suela es plana y se amolda al pie después de una semana.",
    ],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    care: ["Limpiar con paño húmedo", "Nutrir el cuero cada temporada", "No sumergir"],
    hour: "09:40",
  },
  {
    slug: "panuelo-cenital",
    ref: "11",
    name: "Pañuelo Cenital",
    category: "Accesorios",
    material: "Lino",
    materialDetail: "Lino ligero, 110 g",
    price: 42,
    image: "/assets/producto-panuelo.webp",
    alt: "Pañuelo cuadrado de lino sin teñir, plegado sobre un muro de cal",
    detailImage: "/assets/detalle-panuelo.webp",
    detailAlt: "Macro del dobladillo cosido a mano del pañuelo de lino",
    summary: "Noventa centímetros de lino de 110 gramos, con el bajo cosido a mano.",
    body: [
      "Un cuadrado de noventa centímetros en el lino más fino de la colección. Sirve de pañuelo, de cinta o de sombra improvisada.",
      "El bajo va enrollado y cosido a mano, que es la única forma de que un lino tan ligero no se deshilache.",
    ],
    sizes: ["Talla única"],
    care: ["Lavar a mano", "No usar secadora", "Plancha templada"],
    hour: "12:00",
  },
  {
    slug: "cinturon-estio",
    ref: "12",
    name: "Cinturón Estío",
    category: "Accesorios",
    material: "Cuero",
    materialDetail: "Cuero de curtición vegetal, 25 mm",
    price: 64,
    image: "/assets/producto-cinturon.webp",
    alt: "Cinturón de cuero natural enrollado sobre un muro de cal",
    detailImage: "/assets/detalle-cinturon.webp",
    detailAlt: "Macro de la hebilla mate y el remate del cinturón",
    summary: "Veinticinco milímetros de cuero vegetal, con hebilla mate sin marca.",
    body: [
      "Una tira de veinticinco milímetros, del mismo cuero que la Sandalia Ánfora, así que los dos envejecen igual.",
      "La hebilla es de latón mateado, sin logotipo ni relieve. Va cosida, no remachada, y se puede cambiar.",
    ],
    sizes: ["80", "85", "90", "95", "100"],
    care: ["Limpiar con paño húmedo", "Nutrir el cuero cada temporada", "No sumergir"],
    hour: "09:40",
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export type Look = {
  ref: string;
  hour: string;
  title: string;
  image: string;
  alt: string;
};

export const looks: Look[] = [
  {
    ref: "01",
    hour: "09:40",
    title: "Camisa Poniente y Pantalón Meridiano",
    image: "/assets/look-1.webp",
    alt: "Hombre con camisa de lino y pantalón de algodón caminando junto a un muro de cal",
  },
  {
    ref: "02",
    hour: "12:00",
    title: "Lino suelto y Sombrero Gnomon",
    image: "/assets/look-2.webp",
    alt: "Mujer con camisa de lino, pantalón ancho y sombrero de rafia sobre escalones de piedra",
  },
  {
    ref: "03",
    hour: "16:20",
    title: "Camiseta Umbra y Bolso Salina",
    image: "/assets/look-3.webp",
    alt: "Hombre con camiseta de algodón bajando unas escaleras con un bolso de red",
  },
  {
    ref: "04",
    hour: "19:10",
    title: "Camisa Poniente y Gafas Solsticio",
    image: "/assets/look-4.webp",
    alt: "Mujer con camisa de lino y gafas de sol frente a un muro de cal iluminado",
  },
];

// The meridian rail's hour marks: a working summer day from first light to
// last. Rendered once, page-wide, as the brief's second-read moment.
export const hours: number[] = [6, 8, 10, 12, 14, 16, 18, 20];
