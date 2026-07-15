import { createFileRoute } from "@tanstack/react-router";

import { AuthPanel } from "../components/site/AuthPanel";
import { SiteFooter } from "../components/site/SiteFooter";
import { SiteNav } from "../components/site/SiteNav";

export const Route = createFileRoute("/cuenta/entrar")({
  head: () => ({
    meta: [
      { title: "Entrar | Meridiana" },
      {
        name: "description",
        content:
          "Accede a tu cuenta Meridiana para seguir pedidos y listas guardadas.",
      },
      { property: "og:title", content: "Entrar | Meridiana" },
    ],
  }),
  component: EntrarPage,
});

function EntrarPage() {
  return (
    <>
      <SiteNav />
      <main>
        <AuthPanel mode="entrar" />
      </main>
      <SiteFooter />
    </>
  );
}
