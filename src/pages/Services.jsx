import React from 'react'
import { motion } from 'framer-motion'
import "./Services.css";

 

//parent container
const containerVariant = {
  hidden:{opacity:0,},
  
visible: { opacity: 1, transition: { staggerChildren: 0.15 , delayChildren:0.1} }
  

}
  
  // child container
const childContainerVariant = {
  hidden: {
     opacity:0, y: 100
  },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: "easeIn" },
    
    
  }
}
  


const Services = () => {
  return (
    <motion.div
      id="services"
      className="services"
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
    >
      <h1 className="services-content">OUR SERVICES</h1>
      <motion.div className="cards-container">
        <motion.div
          className="card"
          variants={childContainerVariant}
          whileHover={{ scale: 1.05 }}
        >
          <h2 className="services-mobapp">Mobile App Development</h2>
          <p>
            It is no secret that smartphones have become a part of our daily
            life and you need just the right applications to do the things you
            need. We develop Android and iOS applications to meet your business
            needs.
          </p>
        </motion.div>

        <motion.div
          className="card"
          variants={childContainerVariant}
          whileHover={{ scale: 1.05 }}
        >
          <h2 className="webapp">Web Application Development</h2>
          <p>
            As businesses move online, they need a trusted partner to help them
            achieve this while staying focused on their commitment to the
            customer. Our web-based applications are not only secure but also
            friendly to use.
          </p>
        </motion.div>

        <motion.div
          className="card"
          variants={childContainerVariant}
          whileHover={{ scale: 1.05 }}
        >
          <h2>Enterprise Application Development</h2>
          <p>
            These are customized applications for business requirements and can
            be deployed on a variety of platforms across corporate networks,
            intranet etc.
          </p>
        </motion.div>

        <motion.div
          className="card"
          variants={childContainerVariant}
          whileHover={{ scale: 1.05 }}
        >
          <h2>Payment Solution</h2>
          <p>
            Nepserv Consults limited is involved in developing cashless payment
            ecosystems across different industries. It has developed Nepserv
            Vantage, a payments solution coupled with a management information
            system designed to improve efficiency of operations for players in
            the Micro Finance Industry..
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );

}


export default Services