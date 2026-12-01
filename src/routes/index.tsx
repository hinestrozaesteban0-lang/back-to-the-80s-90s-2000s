import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/party/Landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Back to the 80's, 90's & 2000's · Sábado 12 de Diciembre" },
      { name: "description", content: "Fiesta retro en el Club Árabe (Sierra Maestra). Entrada 5 €. ¡Premio al mejor outfit retro!" },
      { property: "og:title", content: "Back to the 80's, 90's & 2000's · Sábado 12 de Diciembre" },
      { property: "og:description", content: "Fiesta retro en el Club Árabe (Sierra Maestra). Entrada 5 €. ¡Premio al mejor outfit retro!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});
