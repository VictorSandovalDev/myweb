import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee
          items={["AGENTES DE IA", "AUTOMATIZACIÓN", "SOFTWARE A MEDIDA"]}
          bg="var(--color-violet)"
          duration="26s"
          star="★"
          className="border-y-[3px] border-ink py-3.5 text-white [&_.font-display]:text-white"
        />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
