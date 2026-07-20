import { motion } from "framer-motion";
import {
  reveal,
  staggerGroup,
  viewportOnce,
} from "@/components/animations/motionPresets";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { TextReveal } from "@/components/animations/TextReveal";

const principles = ["Pixel-perfect", "UI/UX Design", "Performance"];

export function About() {
  return (
    <section id="sobre" className="section-shell about" aria-labelledby="about-title">
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="section-heading"
      >
        <div className="section-heading__meta">
          <span>03</span>
          <span>Sobre mim</span>
        </div>
        <KineticHeading
          id="about-title"
          className="font-display text-balance"
          text="Precisão visual. Energia humana."
        />
      </motion.div>

      <motion.div
        className="about-layout"
        variants={staggerGroup}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <div className="about-statement">
          <TextReveal 
            className="font-display text-4xl leading-tight" 
            text="Construo interfaces imersivas sem deixar ninguém para trás." 
          />
        </div>

        <motion.div variants={staggerGroup} className="about-copy">
          <motion.p variants={reveal}>
            Meu trabalho combina cuidado pixel-perfect, design centrado no usuário e
            performance como parte da experiência — não como correção posterior.
          </motion.p>
          <motion.p variants={reveal}>
            Fora da tela, o basquete reforça disciplina e trabalho em equipe. O violão afia o foco,
            o ritmo e a criatividade que levo para cada produto.
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.div
        className="principles"
        variants={staggerGroup}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {principles.map((principle, index) => (
          <motion.div key={principle} variants={reveal}>
            <div className="principle">
              <span>0{index + 1}</span>
              <h3 className="font-display">{principle}</h3>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
