import { useState } from "react";
import "./NavBar.css";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const menuVariants = {
  closed: {
    clipPath: "inset(0 0 100% 0)",
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },

  open: {
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delayChildren: 0.15,
      staggerChildren: 0.08,
    },
  },
};

const linkVariants = {
  closed: {
    opacity: 0,
    y: -15,
    transition: {
      duration: 0.15,
    },
  },

  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

const links = [
  { name: "Home", href: "#inicio" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuHamburguesa, setMenuHamburguesa] = useState(false);

  const [hidden, setHidden] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? latest;

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <>
      <motion.nav
        className="navbar"
        initial={{
          y: "-100%",
          opacity: 0,
        }}
        animate={{
          y: hidden && !menuHamburguesa ? "-100%" : "0%",
          opacity: 1,
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <button
          type="button"
          aria-label="Abrir o cerrar navegación"
          aria-expanded={menuHamburguesa}
          aria-controls="navbar-links"
          className="menu-button"
          onClick={() => setMenuHamburguesa(!menuHamburguesa)}
        >
          <motion.span
            className="menu-line"
            animate={{
              rotate: menuHamburguesa ? 45 : 0,
              y: menuHamburguesa ? 8 : 0,
            }}
            transition={{ duration: 0.3 }}
          />

          <motion.span
            className="menu-line"
            animate={{
              opacity: menuHamburguesa ? 0 : 1,
              scaleX: menuHamburguesa ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
          />

          <motion.span
            className="menu-line"
            animate={{
              rotate: menuHamburguesa ? -45 : 0,
              y: menuHamburguesa ? -8 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
        </button>

        {/* Navegación desktop */}

        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href} className="navbar-lista">
              <a className="links-navbar" href={link.href}>
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Navegación mobile */}

        <motion.ul
          id="navbar-links"
          className="navbar-mobile"
          variants={menuVariants}
          initial="closed"
          animate={menuHamburguesa ? "open" : "closed"}
          inert={!menuHamburguesa}
        >
          {links.map((link) => (
            <motion.li
              key={link.href}
              className="navbar-lista"
              variants={linkVariants}
            >
              <a
                className="links-navbar"
                href={link.href}
                onClick={() => setMenuHamburguesa(false)}
              >
                {link.name}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </motion.nav>
    </>
  );
}

export default Navbar;
