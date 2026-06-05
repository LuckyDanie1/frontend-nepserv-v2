import { useState } from "react";
import "./Navbar.css";
import nepservlogo from "../assets/images/nepservlogo.png";
import { motion } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#partners", label: "Partners" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Contact Us" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <motion.img
        whileHover={{ scale: 1.01 }}
        className="navbar-logo"
        src={nepservlogo}
        alt="logo"
      />

      <button
        className={`hamburger ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)} /*opens our hamburger menu*/
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      <motion.ul className={`navbar-links ${isOpen ? "open" : ""}`}>
        {links.map(({ href, label }) => (
          <motion.li key={href} whileHover={{ scale: 1.03 }}>
            <a href={href} onClick={closeMenu}>
              {label}
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </nav>
  );
};

export default Navbar;
