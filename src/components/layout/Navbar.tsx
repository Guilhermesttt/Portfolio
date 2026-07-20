import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { cinematicEase } from "@/components/animations/motionPresets";
import { Magnet } from "../reactbits/Magnet";

const links = [
  { name: "Home", href: "#home" },
  { name: "Projetos", href: "#projetos" },
  { name: "Skills", href: "#skills" },
  { name: "Sobre", href: "#sobre" },
  { name: "Contato", href: "#contato" },
];

export function Navbar() {
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }

    return () => lenis?.start();
  }, [isMobileMenuOpen, lenis]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector<HTMLElement>(href);
    if (!element) return;

    if (lenis) {
      lenis.scrollTo(element, {
        offset: -76,
        immediate: Boolean(shouldReduceMotion),
        force: true,
      });
      return;
    }

    element.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <header className="site-header">
        <a
          className="site-mark font-display"
          href="#home"
          aria-label="Guilherme Sant'ana — início"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("#home");
          }}
        >
          GS<span>.</span>
        </a>

        <nav className="desktop-nav hidden md:flex" aria-label="Navegação principal">
          {links.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <Magnet key={link.name} className="magnet-wrapper">
                <a
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo(link.href);
                  }}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="nav-line"
                      transition={{ duration: 0.38, ease: cinematicEase }}
                    />
                  )}
                </a>
              </Magnet>
            );
          })}
        </nav>

        <button
          className="menu-trigger md:hidden"
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span className="sr-only">{isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}</span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.3, ease: cinematicEase }}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </motion.span>
        </button>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Navegação mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: cinematicEase }}
          >
            {links.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                aria-current={activeSection === link.href.slice(1) ? "page" : undefined}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  duration: 0.42,
                  ease: cinematicEase,
                }}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(link.href);
                }}
              >
                {link.name}
                <span>0{index + 1}</span>
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
