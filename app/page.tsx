import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Footer from "./components/Footer";
import SiteBackground from "./components/SiteBackground";
import Spotlight from "./components/Spotlight";

export default function Home() {
  return (
    <main className="relative min-h-screen text-foreground">
      <SiteBackground />
      <Spotlight />
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Footer />
    </main>
  );
}
