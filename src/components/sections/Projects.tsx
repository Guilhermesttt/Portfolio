import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  cinematicEase,
  reveal,
  viewportOnce,
} from "@/components/animations/motionPresets";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { KineticHeading } from "@/components/animations/KineticHeading";

const styles = [
  "poster-art--signal", 
  "poster-art--type",
  "poster-art--arch",
  "poster-art--orbit",
  "poster-art--court",
  "poster-art--wave",
  "poster-art--mesh",
];

const projects = [
  {
    id: 1,
    title: "Checkpoint Launcher",
    type: "Launcher Desktop",
    shortWord: "Checkpoint",
    desc: "Um launcher customizado e robusto voltado para agilidade e organização do ambiente de desktop.",
    tags: ["React", "TypeScript", "Desktop"],
    link: "https://checkpointlauncher.com/",
    styleIndex: 0,
  },
  {
    id: 2,
    title: "The Last of Us",
    type: "Fan website / fullstack",
    shortWord: "The",
    desc: "Fã-site da franquia com história, galeria de personagens e sistema de música integrado.",
    tags: ["React", "Redux", "Node", "MongoDB", "Sass"],
    link: "https://tlou-remastered-br.netlify.app",
    styleIndex: 1,
  },
  {
    id: 3,
    title: "Raissa Sant'Ana",
    type: "Advocacy / institucional",
    shortWord: "Raissa",
    desc: "Site profissional para escritório de advocacia com design elegante e foco em conversão.",
    tags: ["React", "Tailwind", "TypeScript"],
    link: "https://raissasantanadv.netlify.app",
    styleIndex: 2,
  },
  {
    id: 4,
    title: "Barros e Almeida Adv",
    type: "Landing Page / institucional",
    shortWord: "Barros",
    desc: "Apresentação e captação de clientes para escritório de advocacia com foco em conversão.",
    tags: ["Landing Page", "Frontend"],
    link: "https://barrosalmeidaadv.com.br",
    styleIndex: 3,
  },
  {
    id: 5,
    title: "Lumi Criativo",
    type: "Estúdio Criativo",
    shortWord: "Lumi",
    desc: "Portfólio dinâmico para estúdio focado em design, branding e estratégias visuais.",
    tags: ["Landing Page", "Creative Studio"],
    link: "https://lumicriativo.netlify.app",
    styleIndex: 4,
  },
  {
    id: 6,
    title: "GastroPass",
    type: "Clube gourmet",
    shortWord: "GastroPass",
    desc: "Clube gourmet com sistema de assinaturas, integração de pagamento e acesso a restaurantes premium.",
    tags: ["React", "Tailwind", "Firebase", "TS"],
    link: "https://gastropass-gourmetclub.netlify.app",
    styleIndex: 5,
  },
  {
    id: 7,
    title: "Sereno Social",
    type: "Social media",
    shortWord: "Sereno",
    desc: "Plataforma social focada em saúde mental com sistema de conexões, criada em hackathon universitário.",
    tags: ["React", "Node", "Tailwind", "TS"],
    link: "https://sereno-health.netlify.app",
    styleIndex: 6,
  },
  {
    id: 8,
    title: "Lead the Dragon",
    type: "Web App",
    shortWord: "Lead",
    desc: "Plataforma web interativa com foco em gamificação e progressão de usuário.",
    tags: ["Frontend", "Web", "Interativo"],
    link: "https://lead-the-dragon.netlify.app/",
    styleIndex: 1,
  },
];

export function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 520, damping: 38, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 520, damping: 38, mass: 0.35 });
  const [isCursorVisible, setIsCursorVisible] = useState(false);

  return (
    <section
      id="projetos"
      className="section-shell projects"
      aria-labelledby="projects-title"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || shouldReduceMotion) return;
        cursorX.set(event.clientX);
        cursorY.set(event.clientY);
      }}
    >
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="section-heading"
      >
        <div className="section-heading__meta">
          <span>01</span>
          <span>Trabalhos selecionados</span>
        </div>
        <KineticHeading
          id="projects-title"
          className="font-display text-balance"
          text="Projetos que viram movimento."
        />
      </motion.div>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{
              delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
              duration: 0.72,
              ease: cinematicEase,
            }}
            className="project-card-shell"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && !shouldReduceMotion) {
                setIsCursorVisible(true);
              }
            }}
            onPointerLeave={() => setIsCursorVisible(false)}
          >
            <SpotlightCard className="project-card-spotlight">
              <Card className="project-card">
                <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Abrir projeto ${project.title}`}>
              <div className="project-card__visual">
                <div className={`poster-art ${styles[project.styleIndex]}`} aria-hidden="true">
                  <div className="poster-grid"></div>
                  <div className="poster-disc"></div>
                  <div className="poster-stripe"></div>
                  <div className="poster-frame"></div>
                  <span className="poster-word">{project.shortWord}</span>
                  <span className="poster-index">GS—26</span>
                </div>
              </div>
              
              <div className="project-card__body">
                <div className="project-card__topline">
                  <span>0{project.id}</span>
                  <span>{project.type}</span>
                </div>
                <h3 className="font-display text-balance">{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-card__footer">
                  <ul aria-label="Tecnologias">
                    {project.tags.map(tag => (
                      <li key={tag}>
                        <Badge variant="outline" className="project-tech-badge">
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right" aria-hidden="true">
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path>
                  </svg>
                </div>
              </div>
                </a>
              </Card>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {isCursorVisible && (
          <motion.div
            className="project-cursor"
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.2, ease: cinematicEase }}
            aria-hidden="true"
          >
            <span>VER PROJETO</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
