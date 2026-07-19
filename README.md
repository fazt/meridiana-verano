# Meridiana

Sitio web de una marca de ropa de verano mediterránea. El concepto del diseño es un **reloj de sol**: una *meridiana* es la línea meridiana incrustada en el suelo de las catedrales para medir la luz del mediodía por la sombra que proyecta. La página es ese instrumento — las prendas se muestran por cómo se comportan bajo el sol, un raíl meridiano con marcas horarias recorre el borde de la página, y el hero es un film scrubbed por scroll donde el sol desciende y la sombra ultramar se alarga sobre la pared de cal.

![Meridiana](refs/meridiana_cover.png)

## Características

- **Landing cinemática** — hero con film de ~5 s ligado al scroll (101 frames sobre canvas), capítulos de scroll con Lenis + GSAP ScrollTrigger.
- **Catálogo** (`/tienda`) — filtros por categoría, búsqueda, y una página por prenda (`/tienda/:slug`).
- **Cuentas reales** — registro e inicio de sesión (`/cuenta/registro`, `/cuenta/entrar`) con Supabase Auth.
- **Panel de administración** (`/panel`) — gestión del sitio y de suscriptores del newsletter, restringido por rol.
- **SEO** — `sitemap.xml` y `robots.txt` generados como rutas del servidor.

## Stack

| Capa | Tecnología |
| --- | --- |
| UI | React 19, Tailwind CSS 4, Radix UI |
| Framework | TanStack Start (SSR) + TanStack Router (rutas por archivo) + TanStack Query |
| Animación | GSAP ScrollTrigger + Lenis |
| Backend | Supabase (Postgres + Auth), migraciones en `supabase/migrations/` |
| Runtime | Cloudflare Workers (SSR), assets estáticos desde `dist/client` |
| Tooling | Bun, Vite 7, TypeScript, ESLint + Prettier |

## Estructura

```
app/        aplicación TanStack Start (src/routes/ = rutas por archivo)
refs/       imágenes y films de referencia del diseño
supabase/   config y migraciones SQL (esquema, seed, roles admin)
```

## Desarrollo local

Requiere [Bun](https://bun.sh) y un proyecto de Supabase.

```bash
cd app
bun install
bun run dev        # servidor de desarrollo (Vite)
bun run typecheck  # tsc --noEmit
bun run build      # build de producción (SSR worker + client)
```

El worker espera `SUPABASE_URL` y `SUPABASE_ANON_KEY` en su entorno; las migraciones de `supabase/migrations/` crean el esquema, el seed del catálogo y los roles de administrador.

## Diseño

Paleta bloqueada al concepto: cal (`#e8eaee` / `#f7f8fa`) como muro, tinta azul-negra (`#101426`) para el tipo, y **un solo acento ultramar** (`#2438c0`) — el color de la sombra bajo un sol duro, iluminada solo por el cielo. Tipografía: Cabinet Grotesk (display) e Inter Tight (cuerpo, numerales tabulares para las marcas horarias y precios). El brief completo está en [`app/design-brief.md`](app/design-brief.md).
