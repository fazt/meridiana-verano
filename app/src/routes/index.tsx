import { createFileRoute } from "@tanstack/react-router";

import { SmoothScroll } from "../components/site/SmoothScroll";
import { MeridianRail } from "../components/site/MeridianRail";
import { Hero } from "../components/site/Hero";
import { Coleccion } from "../components/site/Coleccion";
import { Materiales } from "../components/site/Materiales";
import { Lookbook } from "../components/site/Lookbook";
import { Accesorios } from "../components/site/Accesorios";
import { Newsletter } from "../components/site/Newsletter";
import { SiteFooter } from "../components/site/SiteFooter";

export const Route = createFileRoute("/")({
  // No title/description here on purpose: the home page inherits the site's
  // metadata from the root route, so a shared link to "/" shows the owner's
  // values. Add a `head` here only to give a SPECIFIC page its own values.
  component: Index,
});

// Section order is the contract in app/design-brief.md: image-as-canvas,
// staggered masonry, off-grid split, horizontal rail, bento, solid CTA block.
// Six sections, six distinct layout families, no consecutive repeats.
function Index() {
  return (
    <>
      <SmoothScroll />
      <MeridianRail />
      <main>
        <Hero />
        <Coleccion />
        <Materiales />
        <Lookbook />
        <Accesorios />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
