import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { SmoothScroll } from "./components/animations/SmoothScroll";
import { ExperienceLayer } from "./components/animations/ExperienceLayer";
import { Magnet } from "./components/reactbits/Magnet";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    
    document.body.classList.add("font-sans", "antialiased");
  }, []);

  return (
    <SmoothScroll>
      <Navbar />
      <ExperienceLayer />
      
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <footer className="site-footer section-shell">
        <a className="site-mark font-display" href="#home">GS<span>.</span></a>
        <p>Design + código por Guilherme Sant'ana © 2026</p>
        <Magnet className="magnet-wrapper">
          <a href="https://github.com/Guilhermesttt" target="_blank" rel="noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml" aria-hidden="true">
              <path d="m18 16 4-4-4-4"></path>
              <path d="m6 8-4 4 4 4"></path>
              <path d="m14.5 4-5 16"></path>
            </svg>
            <span className="sr-only">GitHub</span>
          </a>
        </Magnet>
      </footer>
    </SmoothScroll>
  );
}

export default App;
