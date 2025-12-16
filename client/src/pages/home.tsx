import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Quotes } from "@/components/sections/Quotes";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Impact } from "@/components/sections/Impact";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-primary/30">
      <Hero />
      <About />
      <Quotes />
      <Skills />
      <Projects />
      <Impact />
      <Vision />
      <Contact />
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5">
        <p>© 2025 AI Engineer Portfolio. All rights reserved.</p>
      </footer>
    </main>
  );
}
