import React from "react";
import { motion } from "framer-motion";
import missionlogo from "../assets/images/missionlogo.png";
import visionlogo from "../assets/images/visionlogo.png";
import circle from "../assets/images/circle.png";
import { FaStar, FaBriefcase } from "react-icons/fa";
import "./About.css";

const About = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="About">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={fadeInUp}
      >
        <div className="header-about">
          <h2>ABOUT US</h2>
        </div>
      </motion.div>

      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={fadeInLeft}
      >
        <div className="first-content">
          Nepserv Consults Limited is an SPV (Special Purpose Vehicle) entity in
          Uganda, serving the Ugandan financial market but tailored to serve the
          global market as well. This Entity was formed through a joint
          partnership between Service Cops Limited and Neptune Software Group.
          The formulation of this entity was driven towards the achievement of a
          key component in the Five-year strategic plan of the two companies,
          i.e. To stay ahead by creating more, efficient and better
          self-sustaining innovative products, business models and solutions
          that are capable of solving real world problems, improvement of
          service delivery and promotion of value.
        </div>
      </motion.div>

      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={staggerContainer}
        className="About-icons"
      >
        <motion.div variants={staggerItem} className="icon icon1">
          <div className="icon-image-wrapper">
            <img src={missionlogo} alt="mission-logo" />
          </div>
          <h3>MISSION</h3>
          <p>Developing value oriented business solutions.</p>
        </motion.div>

        <motion.div variants={staggerItem} className="icon icon2">
          <div className="icon-image-wrapper">
            <img src={visionlogo} alt="visionlogo" />
          </div>
          <h3>VISION</h3>
          <p>Creating technology for everyday use.</p>
        </motion.div>

        <motion.div variants={staggerItem} className="icon icon3">
          <div className="icon-image-wrapper">
            <img src={circle} alt="circle" />
          </div>
          <h3>CORE VALUES</h3>
          <ul>
            <li>People</li>
            <li>Innovation</li>
            <li>Excellence</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Expertise Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={scaleUp}
      >
        <div className="second-content">
          <h2>OUR EXPERTISE</h2>
          <p>
            The firm specializes in developing innovative proprietary technology
            platforms that are targeted to drive value to ecosystems rather than
            one-off customers for a single market segment. The platforms and the
            technology solutions are made to serve millions of customers in the
            Financial Services sector nationally, regionally and at global
            level. Nepserv Consults Limited aims at discovering gaps, challenges
            and problems being experienced by players in the various sectors of
            the country, at national, regional and global Level. It then seeks
            to provide solutions Through its experienced teams and knowledge
            that improve processes and provide value. Our Solutions such as
            YouRemit, Nepserv Vantage are currently serving over 5 million
            customers in the Banking and Financial Services sector in the East
            Africa and global market.
          </p>
        </div>
      </motion.div>

      {/* Third Content Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={fadeInRight}
      >
        <div className="third-content">
          <div className="third-content-header">
            WHY CHOOSE NEPSERV YOU ASK?
          </div>

          <motion.div
            className="quality-box"
            whileHover={{ scale: 1.02, x: 10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="box-icon-wrapper">
              <FaStar className="box-icon" />
            </div>
            <div className="box-content">
              <h2>Quality</h2>
              <p>
                At NepServ we ensure quality in all our products and services
              </p>
            </div>
          </motion.div>

          <motion.div
            className="expertise-box"
            whileHover={{ scale: 1.02, x: 10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="box-icon-wrapper">
              <FaBriefcase className="box-icon" />
            </div>
            <div className="box-content">
              <h2>Experience & Expertise</h2>
              <p>
                The combination of working with our partners and our
                technological experts positions us to stand out from all other
                fintech companies around the globe.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={staggerContainer}
        className="stats"
      >
        <motion.div variants={staggerItem} className="stat stat1">
          <motion.h2
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          >
            1M+
          </motion.h2>
          <p>Plus Clients</p>
        </motion.div>

        <motion.div variants={staggerItem} className="stat stat2">
          <motion.h2
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
              delay: 0.1,
            }}
          >
            24/7
          </motion.h2>
          <p>Hour Support</p>
        </motion.div>

        <motion.div variants={staggerItem} className="stat stat3">
          <motion.h2
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
              delay: 0.2,
            }}
          >
            4+
          </motion.h2>
          <p>Plus Strategic Partners</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
