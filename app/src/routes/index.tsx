import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "../components/site/Hero";
import { Coleccion } from "../components/site/Coleccion";
import { Materiales } from "../components/site/Materiales";
import { Lookbook } from "../components/site/Lookbook";
import { Accesorios } from "../components/site/Accesorios";
import { Newsletter } from "../components/site/Newsletter";
import { SiteFooter } from "../components/site/SiteFooter";
import {
  countProducts,
  listLooks,
  listProducts,
} from "../lib/api/catalog.functions";

export const Route = createFileRoute("/")({
  // No title/description here on purpose: the home page inherits the site's
  // metadata from the root route, so a shared link to "/" shows the owner's
  // values. Add a `head` here only to give a SPECIFIC page its own values.
  //
  // Three reads, issued together rather than in sequence, so the page costs one
  // round trip to the database instead of three.
  loader: async () => {
    const [featured, looks, total] = await Promise.all([
      listProducts({ data: { featuredOnly: true } }),
      listLooks(),
      countProducts(),
    ]);
    return { featured, looks, total };
  },
  component: Index,
});

// Section order is the contract in app/design-brief.md: image-as-canvas,
// staggered masonry, off-grid split, horizontal rail, bento, solid CTA block.
// Six sections, six distinct layout families, no consecutive repeats.
//
// SmoothScroll and MeridianRail are mounted in __root, since they are site-wide
// chrome rather than home-page furniture.
function Index() {
  const { featured, looks, total } = Route.useLoaderData();

  return (
    <>
      <main>
        <Hero />
        <Coleccion products={featured} total={total} />
        <Materiales />
        <Lookbook looks={looks} />
        <Accesorios />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
