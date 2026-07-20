import { motion } from "framer-motion";
import { Magnet } from "../reactbits/Magnet";
import {
  cinematicEase,
  reveal,
  staggerGroup,
  viewportOnce,
} from "@/components/animations/motionPresets";

const contactTitleGroup = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.08 },
  },
};

const contactTitleLine = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: cinematicEase },
  },
};

const contactLinks = [
  {
    label: "WhatsApp",
    detail: "Iniciar conversa",
    href: "https://wa.me/5582981159207",
    icon: "message",
  },
  {
    label: "LinkedIn",
    detail: "Conectar",
    href: "https://www.linkedin.com/in/guilherme-lima-de-sant-ana-b243aa359/",
    icon: "briefcase",
  },
  {
    label: "E-mail",
    detail: "Enviar mensagem",
    href: "mailto:dev.guilhermesantana@gmail.com",
    icon: "mail",
  },
];

function ContactIcon({ type }: { type: string }) {
  if (type === "message") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 12h.01" />
        <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M22 13a18.15 18.15 0 0 1-20 0" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </svg>
    );
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="section-shell contact-inner">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="eyebrow">Tem um projeto em mente? <span /></p>
          <motion.h2
            id="contact-title"
            className="font-display text-balance contact-title"
            variants={contactTitleGroup}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <span className="contact-title__line">
              <motion.span variants={contactTitleLine}>Vamos criar algo</motion.span>
            </span>
            <span className="contact-title__line">
              <motion.em variants={contactTitleLine}>que fica.</motion.em>
            </span>
          </motion.h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="contact-note"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <p>Baseado em Delmiro Gouveia.<br />Aberto para trabalhar com o mundo.</p>
          </motion.div>

          <motion.div
            className="contact-links flex flex-col gap-4 w-full"
            variants={staggerGroup}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {contactLinks.map((link) => (
              <Magnet key={link.label} className="w-full">
                <motion.a
                  variants={reveal}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  <ContactIcon type={link.icon} />
                  <span><strong>{link.label}</strong><small>{link.detail}</small></span>
                  <svg className="contact-link__arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </motion.a>
              </Magnet>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
