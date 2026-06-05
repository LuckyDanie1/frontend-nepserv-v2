import React, { useEffect, useState } from "react";
import "./Hero.css";
import gold from "../assets/images/gold.JPG";
import { motion } from "framer-motion";

const fullText = "CREATING TECHNOLOGY AND FINANCIAL SERVICES FOR EVERYONE";

const Hero = () => {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 60);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <div className="header">
      <div className="header-image">
        <img src={gold} alt="" />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
          className="header-content"
        >
          {displayed}
          {index < fullText.length && <span className="cursor">|</span>}
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
