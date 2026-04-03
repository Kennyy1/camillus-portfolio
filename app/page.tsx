import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Footer } from "@/components/home/footer";
import { Hero } from "@/components/home/hero";
import { Navbar } from "@/components/home/navbar";
import { Projects } from "@/components/home/projects";
import { Research } from "@/components/home/research";
import { Skills } from "@/components/home/skills";

export default function Home() {
  return (
    <div className="page-shell bg-[color:var(--background)] text-[color:var(--foreground)]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
