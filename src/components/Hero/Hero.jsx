import "./Hero.css";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Magnetic from "../../magnetic/magnetic";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const profileY = useTransform(scrollYProgress, [0, 1], ["0px", "150px"]);

  return (
    <>
      <section id="inicio" ref={heroRef} className="hero">
        <h1 className="titulo-hero-container">
          <span className="hero-text-mask">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Joaquín
            </motion.span>
          </span>

          <span className="hero-text-mask">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Gonzalez
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants}>Desarrollador Web</motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            Impulso tu negocio con herramientas digitales modernas y
            funcionales, adaptadas a tus necesidades y objetivos.
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <Magnetic>
              <a className="hero-link" href="#projects">
                Proyectos
              </a>
            </Magnetic>

            <Magnetic>
              <a
                className="hero-link"
                target="_blank"
                rel="noopener noreferrer"
                href="https://wa.me/5491178224026?text=Hola%20Joaquin,%20vi%20tu%20portfolio%20y%20me%20gustaría%20consultarte%20por%20un%20proyecto."
              >
                <FaWhatsapp className="wpp-icon" /> WhatsApp
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-profile-wrapper"
          style={{ "--hero-profile-y": profileY }}
        >
          <motion.img
            className="hero-profile"
            src={`${import.meta.env.BASE_URL}img/perfil2.png`}
            alt="Retrato de Joaquín Gonzalez"
            width={1279}
            height={1230}
            initial={{
              opacity: 0,
              y: 60,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.4,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
      </section>
    </>
  );
}

export default Hero;
