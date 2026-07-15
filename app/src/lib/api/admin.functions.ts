import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireAdmin, supabaseServer } from "../supabase.server";
import { CATEGORIES, MATERIALS, type Product } from "../../components/site/data";

// The admin write path. Every handler calls requireAdmin() first, and RLS checks
// the same thing again in Postgres against the caller's own JWT. Neither layer
// is decorative: the guard here gives a clean error and keeps unauthorised work
// off the database, and RLS is what actually holds if this file has a bug.

type AdminRow = {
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

const ADMIN_COLUMNS =
  "slug, ref, name, category, material, material_detail, price_cents, image, alt, detail_image, detail_alt, summary, body, sizes, care, hour, featured, published, position";

function toProduct(row: AdminRow): Product {
  return {
    slug: row.slug,
    ref: row.ref,
    name: row.name,
    category: row.category as Product["category"],
    material: row.material as Product["material"],
    materialDetail: row.material_detail,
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

/** Unpublished rows included: the panel is where you go to find them. */
export const adminListProducts = createServerFn({ method: "GET" }).handler(
  async (): Promise<Product[]> => {
    await requireAdmin();
    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from("products")
      .select(ADMIN_COLUMNS)
      .order("position", { ascending: true });
    if (error) throw new Error(error.message);
    return (data as unknown as AdminRow[]).map(toProduct);
  },
);

export const adminStats = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const supabase = supabaseServer();

  const [products, published, looks, subscribers, clientes] = await Promise.all([
    supabase.from("products").select("slug", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("slug", { count: "exact", head: true })
      .eq("published", true),
    supabase.from("looks").select("ref", { count: "exact", head: true }),
    supabase
      .from("newsletter_subscribers")
      .select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
  ]);

  return {
    products: products.count ?? 0,
    published: published.count ?? 0,
    hidden: (products.count ?? 0) - (published.count ?? 0),
    looks: looks.count ?? 0,
    subscribers: subscribers.count ?? 0,
    clientes: clientes.count ?? 0,
  };
});

export const adminListSubscribers = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ id: string; email: string; created_at: string }[]> => {
    await requireAdmin();
    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("id, email, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return data ?? [];
  },
);

const productInput = z.object({
  slug: z.string().min(1),
  name: z.string().min(1, "El nombre no puede quedar vacío."),
  category: z.enum(CATEGORIES),
  material: z.enum(MATERIALS),
  materialDetail: z.string().min(1),
  // Euros in, cents stored. Parsing here means a bad number never reaches SQL.
  price: z.number().min(0).max(100000),
  summary: z.string().min(1),
  body0: z.string(),
  body1: z.string(),
  sizes: z.string(),
  care: z.string(),
  hour: z.string(),
  featured: z.boolean(),
  published: z.boolean(),
});

const splitList = (value: string) =>
  value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

export const adminUpdateProduct = createServerFn({ method: "POST" })
  .inputValidator(productInput)
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    await requireAdmin();
    const supabase = supabaseServer();

    const { error } = await supabase
      .from("products")
      .update({
        name: data.name.trim(),
        category: data.category,
        material: data.material,
        material_detail: data.materialDetail.trim(),
        price_cents: Math.round(data.price * 100),
        summary: data.summary.trim(),
        body: [data.body0.trim(), data.body1.trim()].filter(Boolean),
        sizes: splitList(data.sizes),
        care: splitList(data.care),
        hour: data.hour.trim(),
        featured: data.featured,
        published: data.published,
      })
      .eq("slug", data.slug);

    if (error) return { ok: false, error: error.message };
    return { ok: true };
  });

export const adminTogglePublished = createServerFn({ method: "POST" })
  .inputValidator(z.object({ slug: z.string().min(1), published: z.boolean() }))
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    await requireAdmin();
    const supabase = supabaseServer();
    const { error } = await supabase
      .from("products")
      .update({ published: data.published })
      .eq("slug", data.slug);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  });
