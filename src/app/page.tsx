import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Toolbox } from "@/components/Toolbox";
import { Experience } from "@/components/Experience";
import { Work } from "@/components/Work";
import { RestOfIt } from "@/components/RestOfIt";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:border-2 focus:border-[var(--line)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#141414]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Toolbox />
        <Experience />
        <Work />
        <RestOfIt />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
