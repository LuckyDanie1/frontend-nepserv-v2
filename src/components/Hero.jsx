import React, { useEffect, useState } from "react";
import "./Hero.css";
import img1 from "../assets/4k-images/img1.png";
import img2 from "../assets/4k-images/img2.png";
import img3 from "../assets/4k-images/img3.png";
import img4 from "../assets/4k-images/img4.png";
import img5 from "../assets/4k-images/img5.png";
import img6 from "../assets/4k-images/img6.png";
import { motion, AnimatePresence } from "framer-motion";

// Array of your images for background slideshow
const backgroundImages = [img1, img2, img3, img4, img5, img6];

// Rotating phrases - only one word shows at a time
const rotatingPhrases = [
  { text: "Financial solutions", color: "#FFFFFF" },
  { text: "Tech innovations", color: "#60A5FA" }, // Light blue
  { text: "Digital transformation", color: "#EF4444" }, // Red
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);

  // Rotating phrases animation (changes every 4 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Background image slideshow (changes every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero">
      {/* Background Image with Zoom Animation */}
      <motion.div
        key={currentImageIndex}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="hero-background"
      >
        <img src={backgroundImages[currentImageIndex]} alt="Background" />
      </motion.div>

      {/* Dark Gradient Overlay */}
      <div className="hero-overlay"></div>

      {/* Centered Content */}
      <div className="hero-content">
        {/* Rotating Phrase - Centered */}
        <div className="hero-phrase-wrapper">
          <AnimatePresence mode="wait">
            <motion.h1
              key={phraseIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="hero-phrase"
              style={{ color: rotatingPhrases[phraseIndex].color }}
            >
              {rotatingPhrases[phraseIndex].text}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-subtitle"
        >
         Creating technology and financial solutions for everyone.
        </motion.p>
      </div>
    </div>
  );
};

export default Hero;
