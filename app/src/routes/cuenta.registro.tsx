import { createFileRoute } from "@tanstack/react-router";

import { AuthPanel } from "../components/site/AuthPanel";
import { SiteFooter } from "../components/site/SiteFooter";
import { SiteNav } from "../components/site/SiteNav";

export const Route = createFileRoute("/cuenta/registro")({
  head: () => ({
    meta: [
      { title: "Crear cuenta | Meridiana" },
      {
        name: "description",
        content:
          "Crea tu cuenta Meridiana para guardar tallas, pedidos y la carta del mediodía.",
      },
      { property: "og:title", content: "Crear cuenta | Meridiana" },
    ],
  }),
  component: RegistroPage,
});

function RegistroPage() {
  return (
    <>
      <SiteNav />
      <main>
        <AuthPanel mode="registro" />
      </main>
      <SiteFooter />
    </>
  );
}
