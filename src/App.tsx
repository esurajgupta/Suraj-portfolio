import ChatWidget from "./components/ChatWidget";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Stats from "./components/Stats";
import TechStrip from "./components/TechStrip";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { usePauseOffscreen } from "./hooks/usePauseOffscreen";

const App = () => {
  usePauseOffscreen();

  return (
    <>
      <a
        href="#main"
        className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TechStrip />
        <Stats />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
};

export default App;
