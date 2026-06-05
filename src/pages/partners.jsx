import React from "react";
import { motion } from "framer-motion";
import neptune from "../assets/images/neptune.png";
import servicecops from "../assets/images/servicecopslogo.png";
import centenarybanklogo from "../assets/images/centenarybanklogo.png";
import equitylogo from "../assets/images/equitylogo.png";
import hfblogo from "../assets/images/HFBlogo.png";
import "./partners.css";

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const childContainerVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeIn" },
  },
};

const partners = [
  { img: neptune, alt: "neptune-logo" },
  { img: servicecops, alt: "servicecops-logo" },
  { img: centenarybanklogo, alt: "centenary-logo" },
  { img: equitylogo, alt: "equity-logo" },
  { img: hfblogo, alt: "hfb-logo" },
];

const Partners = () => {
  return (
    <motion.div
      className="partners"
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
    >
      <h1 className="header-partners">OUR PARTNERS</h1>
      <motion.div className="cards-partners">
        {partners.map((partner, index) => (
          <motion.div
            className="card-partner"
            key={index}
            variants={childContainerVariant}
            whileHover={{ scale: 1.05 }}
          >
            <img src={partner.img} alt={partner.alt} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Partners;
