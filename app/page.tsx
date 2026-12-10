import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Learning } from "@/components/sections/Learning";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Expertise />
        <Experience />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
