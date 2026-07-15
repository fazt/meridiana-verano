import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { supabaseServer } from "../supabase.server";
import {
  CATEGORIES,
  MATERIALS,
  type Look,
  type Product,
} from "../../components/site/data";

// The catalog's read path. Routes reach the database only through these, never
// by importing supabase.server directly: a loader runs on the client during
// client-side navigation, and a direct import would drag the server module (and
// `cloudflare:workers`) into the browser bundle.

type ProductRow = {
  slug: string;
  ref: string;
  name: string;
  category: string;
  material: string;
  material_detail: string;
  price_cents: number;
  image: string;
  alt: string;
  detail_image: string;
  detail_alt: string;
  summary: string;
  body: string[];
  sizes: string[];
  care: string[];
  hour: string;
  featured: boolean;
  published: boolean;
  position: number;
};

const COLUMNS =
  "slug, ref, name, category, material, material_detail, price_cents, image, alt, detail_image, detail_alt, summary, body, sizes, care, hour, featured, published, position";

function toProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    ref: row.ref,
    name: row.name,
    category: row.category as Product["category"],
    material: row.material as Product["material"],
    materialDetail: row.material_detail,
    // Stored in cents so money is never a float; the UI wants whole euros.
    price: row.price_cents / 100,
    image: row.image,
    alt: row.alt,
    detailImage: row.detail_image,
    detailAlt: row.detail_alt,
    summary: row.summary,
    body: [row.body[0] ?? "", row.body[1] ?? ""],
    sizes: row.sizes,
    care: row.care,
    hour: row.hour,
    featured: row.featured,
    published: row.published,
  };
}

const filterSchema = z.object({
  q: z.string().optional(),
  categoria: z.enum(CATEGORIES).optional(),
  material: z.enum(MATERIALS).optional(),
  featuredOnly: z.boolean().optional(),
});

/**
 * Filtering and search run in Postgres, not in JS over a fetched-everything
 * list: the route only ever holds the rows it is about to render.
 */
export const listProducts = createServerFn({ method: "GET" })
  .inputValidator(filterSchema)
  .handler(async ({ data }): Promise<Product[]> => {
    const supabase = supabaseServer();
    let query = supabase
      .from("products")
      .select(COLUMNS)
      .eq("published", true)
      .order("position", { ascending: true });

    if (data.categoria) query = query.eq("category", data.categoria);
    if (data.material) query = query.eq("material", data.material);
    if (data.featuredOnly) query = query.eq("featured", true);

    const term = data.q?.trim();
    if (term) {
      // Escape PostgREST's or() separators so a comma or paren in the query
      // cannot break out of the filter expression.
      const safe = term.replace(/[,()]/g, " ");
      query = query.or(
        `name.ilike.%${safe}%,material.ilike.%${safe}%,material_detail.ilike.%${safe}%,summary.ilike.%${safe}%`,
      );
    }

    const { data: rows, error } = await query;
    if (error) throw new Error(error.message);
    return (rows as unknown as ProductRow[]).map(toProduct);
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1) }))
  .handler(async ({ data }): Promise<Product | null> => {
    const supabase = supabaseServer();
    const { data: row, error } = await supabase
      .from("products")
      .select(COLUMNS)
      .eq("slug", data.slug)
      .eq("published", true)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return row ? toProduct(row as unknown as ProductRow) : null;
  });

/** The three siblings shown under a product page, never the piece itself. */
export const listRelated = createServerFn({ method: "GET" })
  .inputValidator(z.object({ category: z.enum(CATEGORIES), exclude: z.string() }))
  .handler(async ({ data }): Promise<Product[]> => {
    const supabase = supabaseServer();
    const { data: rows, error } = await supabase
      .from("products")
      .select(COLUMNS)
      .eq("published", true)
      .eq("category", data.category)
      .neq("slug", data.exclude)
      .order("position", { ascending: true })
      .limit(3);

    if (error) throw new Error(error.message);
    return (rows as unknown as ProductRow[]).map(toProduct);
  });

export const listLooks = createServerFn({ method: "GET" }).handler(
  async (): Promise<Look[]> => {
    const supabase = supabaseServer();
    const { data: rows, error } = await supabase
      .from("looks")
      .select("ref, hour, title, image, alt")
      .eq("published", true)
      .order("position", { ascending: true });

    if (error) throw new Error(error.message);
    return rows as unknown as Look[];
  },
);

export const countProducts = createServerFn({ method: "GET" }).handler(
  async (): Promise<number> => {
    const supabase = supabaseServer();
    const { count, error } = await supabase
      .from("products")
      .select("slug", { count: "exact", head: true })
      .eq("published", true);

    if (error) throw new Error(error.message);
    return count ?? 0;
  },
);

/**
 * The newsletter now keeps the address. A repeat address is a success, not an
 * error: telling a stranger "you are already on this list" leaks who is on it.
 */
export const subscribe = createServerFn({ method: "POST" })
  .inputValidator(z.object({ email: z.string().email() }))
  .handler(async ({ data }): Promise<{ ok: true }> => {
    const supabase = supabaseServer();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: data.email.trim().toLowerCase() });

    // 23505 = unique_violation.
    if (error && error.code !== "23505") throw new Error(error.message);
    return { ok: true };
  });
