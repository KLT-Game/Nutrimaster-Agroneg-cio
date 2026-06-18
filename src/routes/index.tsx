import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Partners } from "@/components/Partners";
import { Services } from "@/components/Services";
import { ImageBand } from "@/components/ImageBand";
import { Stats } from "@/components/Stats";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nutri Master — Suinocultura técnica de alto nível · MT" },
      {
        name: "description",
        content:
          "Consultoria técnica especializada em suinocultura em Mato Grosso. Nutrição, manejo, biosseguridade e indicadores de performance.",
      },
      { property: "og:title", content: "Nutri Master — Suinocultura técnica de alto nível" },
      {
        property: "og:description",
        content:
          "Consultoria técnica especializada em suinocultura em Mato Grosso. Da nutrição ao resultado.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Partners />
        <Services />
        <ImageBand />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
