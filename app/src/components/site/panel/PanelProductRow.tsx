import { useRouter } from "@tanstack/react-router";
import { useState } from "react";

import type { Product } from "../data";
import {
  adminTogglePublished,
  adminUpdateProduct,
} from "../../../lib/api/admin.functions";
import { CATEGORIES, MATERIALS } from "../data";

// One editable row. Collapsed it is a hairline row; expanded it is the form.
// Twelve always-open forms would be a wall, and a modal per piece would be a
// worse version of this.

type Save = "idle" | "saving" | "saved" | "error";

export function PanelProductRow({ product }: { product: Product }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [save, setSave] = useState<Save>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: product.name,
    category: product.category,
    material: product.material,
    materialDetail: product.materialDetail,
    price: String(product.price),
    summary: product.summary,
    body0: product.body[0],
    body1: product.body[1],
    sizes: product.sizes.join(", "),
    care: product.care.join(", "),
    hour: product.hour,
    featured: product.featured,
    published: product.published,
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (save !== "idle") setSave("idle");
  };

  async function onSave() {
    const price = Number(form.price.replace(",", "."));
    if (!Number.isFinite(price) || price < 0) {
      setError("El precio tiene que ser un número.");
      setSave("error");
      return;
    }

    setSave("saving");
    const result = await adminUpdateProduct({
      data: { ...form, price, slug: product.slug },
    });

    if (!result.ok) {
      setError(result.error ?? "No se pudo guardar.");
      setSave("error");
      return;
    }
    setSave("saved");
    // The site reads from the database, so the open pages have to re-fetch.
    await router.invalidate();
  }

  async function onToggle() {
    await adminTogglePublished({
      data: { slug: product.slug, published: !form.published },
    });
    set("published", !form.published);
    await router.invalidate();
  }

  return (
    <div className="border-b border-ink/15">
      <div className="flex items-center gap-5 py-4">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex flex-1 items-center gap-5 text-left"
        >
          <span className="w-8 shrink-0 text-xs tabular-nums text-ultramarine">
            {product.ref}
          </span>
          <img
            src={product.image}
            alt=""
            width={36}
            height={48}
            loading="lazy"
            className="h-12 w-9 shrink-0 object-cover"
          />
          <span className="flex-1">
            <span className="block font-display text-base tracking-tight">
              {form.name}
            </span>
            <span className="mt-0.5 block text-xs text-ink/50">
              {form.category} · {form.material}
            </span>
          </span>
          <span className="shrink-0 text-sm tabular-nums text-ink/70">
            {form.price} €
          </span>
        </button>

        <button
          onClick={onToggle}
          className={`shrink-0 border px-3 py-1.5 text-[0.65rem] tracking-[0.1em] uppercase transition-colors duration-300 ${
            form.published
              ? "border-ink/25 text-ink/60 hover:border-ink"
              : "border-ultramarine bg-ultramarine text-chalk-lit"
          }`}
        >
          {form.published ? "Visible" : "Oculta"}
        </button>
      </div>

      {open ? (
        <div className="grid gap-5 pb-8 md:grid-cols-2">
          <Text label="Nombre" value={form.name} onChange={(v) => set("name", v)} />
          <Text
            label="Precio (€)"
            value={form.price}
            onChange={(v) => set("price", v)}
          />
          <Select
            label="Tipo"
            value={form.category}
            options={CATEGORIES}
            onChange={(v) => set("category", v as Product["category"])}
          />
          <Select
            label="Material"
            value={form.material}
            options={MATERIALS}
            onChange={(v) => set("material", v as Product["material"])}
          />
          <Text
            label="Detalle del material"
            value={form.materialDetail}
            onChange={(v) => set("materialDetail", v)}
          />
          <Text label="Hora" value={form.hour} onChange={(v) => set("hour", v)} />
          <Text
            label="Resumen"
            value={form.summary}
            onChange={(v) => set("summary", v)}
            className="md:col-span-2"
          />
          <Area
            label="Primer párrafo"
            value={form.body0}
            onChange={(v) => set("body0", v)}
          />
          <Area
            label="Segundo párrafo"
            value={form.body1}
            onChange={(v) => set("body1", v)}
          />
          <Text
            label="Tallas (separadas por comas)"
            value={form.sizes}
            onChange={(v) => set("sizes", v)}
          />
          <Text
            label="Cuidados (separados por comas)"
            value={form.care}
            onChange={(v) => set("care", v)}
          />

          <div className="flex items-center gap-6 md:col-span-2">
            <label className="flex items-center gap-3 text-sm text-ink/70">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set("featured", e.target.checked)}
                className="h-4 w-4 accent-[#2438c0]"
              />
              Destacada en la portada
            </label>
          </div>

          {save === "error" ? (
            <p className="text-sm text-ultramarine md:col-span-2">{error}</p>
          ) : null}

          <div className="flex items-center gap-6 md:col-span-2">
            <button
              onClick={onSave}
              disabled={save === "saving"}
              className="border border-ink bg-ink px-7 py-3 text-xs tracking-[0.14em] text-chalk-lit uppercase transition-[transform,box-shadow,background-color] duration-150 hover:border-ultramarine hover:bg-ultramarine active:translate-y-[2px] active:shadow-[inset_0_3px_10px_rgba(16,20,38,0.55)] disabled:opacity-55"
            >
              {save === "saving" ? "Guardando" : "Guardar"}
            </button>
            {save === "saved" ? (
              <p className="text-sm text-ink/55">Guardado.</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Text({
  label,
  value,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 text-sm transition-colors focus:border-ultramarine focus:outline-none"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
        {label}
      </span>
      <textarea
        value={value}
        rows={4}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full resize-y border border-ink/20 bg-chalk-lit px-3 py-2 text-sm leading-relaxed transition-colors focus:border-ultramarine focus:outline-none"
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 text-sm transition-colors focus:border-ultramarine focus:outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
