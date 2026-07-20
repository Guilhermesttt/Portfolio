import {
  useEffect,
  useRef,
  useState,
  lazy,
  Suspense,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cinematicEase } from "@/components/animations/motionPresets";
import { Magnet } from "@/components/reactbits/Magnet";

const Lanyard = lazy(() => import("@/components/reactbits/Lanyard/Lanyard"));

const heroSequence = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.1,
    },
  },
};

const heroLine = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: cinematicEase },
  },
};

function useDesktopLayout() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 760px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useDesktopLayout();
  const [showLanyard, setShowLanyard] = useState(false);

  useEffect(() => {
    // Delaying the heavy 3D Lanyard (and its WASM physics) to avoid stuttering initial animations
    const timer = setTimeout(() => setShowLanyard(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const posterY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const parallaxY = isDesktop && !shouldReduceMotion ? posterY : 0;

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (
      !isDesktop ||
      shouldReduceMotion ||
      event.pointerType !== "mouse" ||
      !heroRef.current ||
      !posterRef.current
    ) {
      return;
    }

    const rect = heroRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    tiltXRaw.set((0.5 - y) * 5);
    tiltYRaw.set((x - 0.5) * 7);
    posterRef.current.style.setProperty("--hero-glare-x", `${x * 100}%`);
    posterRef.current.style.setProperty("--hero-glare-y", `${y * 100}%`);
  };

  const resetTilt = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero section-shell"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="hero-rail" aria-hidden="true">
        <span>PORTFOLIO / 2026</span>
        <span>FRONTEND / BRAZIL</span>
      </div>

      <motion.div
        ref={posterRef}
        className="hero-copy"
        variants={heroSequence}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={heroLine} className="eyebrow">
          Disponível para novos projetos <span />
        </motion.p>

        <h1 id="hero-title" className="font-display">
          <span className="hero-title__line">
            <motion.span variants={heroLine}>Guilherme</motion.span>
          </span>
          <span className="hero-title__line">
            <motion.span variants={heroLine} className="hero-title__outline">
              Sant&apos;ana
            </motion.span>
          </span>
        </h1>

        <div className="hero-bottom">
          <motion.div variants={heroLine} className="hero-role">
            <span className="hero-role__index">01</span>
            <p className="font-display">Frontend<br />Developer</p>
          </motion.div>

          <motion.div variants={heroLine} className="hero-intro">
            <p>
              Estudante de Sistemas de Informação na UNIRIOS, criando experiências digitais a
              partir de Delmiro Gouveia.
            </p>
            <Magnet className="magnet-wrapper">
              <a
                href="https://github.com/Guilhermesttt"
                target="_blank"
                rel="noreferrer"
                className="action-link"
              >
                <span>Ver GitHub</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </Magnet>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.34, ease: cinematicEase }}
        style={{
          y: parallaxY,
        }}
        className="relative w-full min-h-[20vh] md:min-h-[75vh] flex items-center justify-center grayscale"
        aria-hidden="true"
      >
        <div className="absolute inset-0 w-full h-full scale-[1.5] md:scale-125 transform-gpu cursor-grab active:cursor-grabbing">
          {showLanyard && (
            <Suspense fallback={null}>
              <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} frontImage="/Dev.png" />
            </Suspense>
          )}
        </div>
      </motion.div>

      <motion.a
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease: cinematicEase }}
        className="scroll-cue"
        href="#projetos"
      >
        <span>Explorar</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </motion.a>
    </section>
  );
}
