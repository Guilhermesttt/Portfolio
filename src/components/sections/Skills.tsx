import { motion } from "framer-motion";
import { SpotlightCard } from "../reactbits/SpotlightCard";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { reveal, viewportOnce, staggerGroup } from "@/components/animations/motionPresets";

const skills = [
  "HTML", 
  "CSS", 
  "JavaScript", 
  "TypeScript", 
  "Node.js", 
  "Tailwind", 
  "Firebase", 
  "Figma", 
  "Unity", 
  "Cursor AI"
];

export function Skills() {
  return (
    <section id="skills" className="section-shell skills-section" aria-labelledby="skills-title">
      <motion.div 
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="section-heading"
      >
        <div className="section-heading__meta">
          <span>02</span>
          <span>Ferramentas e repertório</span>
        </div>
        <KineticHeading
          id="skills-title"
          className="font-display text-balance"
          text="Código, forma e função."
        />
      </motion.div>
      
      <motion.div 
        className="skills-grid !grid-cols-2 md:!grid-cols-3 lg:!grid-cols-5 !border-t-0 gap-4"
        variants={staggerGroup}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {skills.map((skill, index) => (
          <motion.div 
            key={skill}
            variants={reveal}
            custom={index}
          >
            <SpotlightCard className="project-card-spotlight h-full">
              <article className="skill-item border-none bg-transparent rounded-xl px-3 py-5 h-full flex flex-col justify-center items-center text-center">
                <div>
                  <span className="text-primary text-xs font-bold tracking-widest mb-3 block">
                    0{index + 1}
                  </span>
                  <h3 className="font-display">{skill}</h3>
                </div>
              </article>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
