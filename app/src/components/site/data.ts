// Catalog SHAPE. The rows themselves live in Supabase and are fetched through
// src/lib/api/catalog.functions.ts.
//
// The twelve pieces this site launched with were seeded from the arrays that
// used to sit here; that snapshot is preserved as
// supabase/migrations/20260715021000_meridiana_seed.sql. The panel is the source
// of truth now, so nothing may be hard-coded here again: a copy would silently
// disagree with the database the moment anyone edits a price.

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
  /** Whole euros. Stored as cents in Postgres; converted at the boundary. */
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
  featured: boolean;
  published: boolean;
};

export type Look = {
  ref: string;
  hour: string;
  title: string;
  image: string;
  alt: string;
};

// The meridian rail's hour marks: a working summer day from first light to
// last. Rendered once, page-wide, as the brief's second-read moment. Not
// content, so not in the database.
export const hours: number[] = [6, 8, 10, 12, 14, 16, 18, 20];
