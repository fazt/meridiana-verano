// Catalog data for the Meridiana summer collection. The label is fictional, so
// names, materials and prices are invented content, kept plausible and
// internally consistent (see app/design-brief.md, "Copy rules honored").

export type Product = {
  ref: string;
  name: string;
  material: string;
  price: number;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    ref: "01",
    name: "Camisa Poniente",
    material: "Lino lavado",
    price: 95,
    image: "/assets/producto-camisa.webp",
    alt: "Camisa de lino lavado color hueso, doblada sobre un muro de cal",
  },
  {
    ref: "02",
    name: "Pantalón Meridiano",
    material: "Algodón ligero",
    price: 110,
    image: "/assets/producto-pantalon.webp",
    alt: "Pantalón de algodón ligero color tiza, doblado sobre un muro de cal",
  },
  {
    ref: "03",
    name: "Camiseta Umbra",
    material: "Punto de algodón",
    price: 55,
    image: "/assets/producto-camiseta.webp",
    alt: "Camiseta de punto de algodón sin teñir, doblada sobre un muro de cal",
  },
  {
    ref: "04",
    name: "Sombrero Gnomon",
    material: "Rafia trenzada",
    price: 68,
    image: "/assets/producto-sombrero.webp",
    alt: "Sombrero de rafia trenzada de ala ancha sobre un muro de cal",
  },
  {
    ref: "05",
    name: "Gafas Solsticio",
    material: "Acetato",
    price: 120,
    image: "/assets/producto-gafas.webp",
    alt: "Gafas de sol de acetato transparente con lentes azules",
  },
  {
    ref: "06",
    name: "Bolso Salina",
    material: "Red de algodón",
    price: 85,
    image: "/assets/producto-bolso.webp",
    alt: "Bolso de red de algodón sin teñir sobre un muro de cal",
  },
];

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
