import React from "react";
import { motion } from "framer-motion";
import "./Services.css";

// Our icons
import {
  MdMobileFriendly,
  MdWeb,
  MdBusinessCenter,
  MdPayment,
} from "react-icons/md";

// Parent container animation
const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

// Child card animation
const childContainerVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: "Mobile App Development",
      description:
        "We develop Android and iOS applications to meet your business needs. Smartphone solutions that transform how you connect with customers.",
      icon: <MdMobileFriendly />,
    },
    {
      id: 2,
      title: "Web Application Development",
      description:
        "Secure, user-friendly web applications that help businesses move online while staying focused on customer commitment.",
      icon: <MdWeb />,
    },
    {
      id: 3,
      title: "Enterprise Application Development",
      description:
        "Customized applications for business requirements, deployable across corporate networks, intranet, and enterprise systems.",
      icon: <MdBusinessCenter />,
    },
    {
      id: 4,
      title: "Payment Solutions",
      description:
        "Cashless payment ecosystems with management information systems to improve operational efficiency across industries.",
      icon: <MdPayment />,
    },
    /*{
      id: 5,
      title: "Payment Solutions",
      description:
        "Cashless payment ecosystems with management information systems to improve operational efficiency across industries.",
      icon: <MdPayment />,
    },*/


  ];

  return (
    <motion.section
      id="services"
      className="services"
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} 
    >
      <h1 className="services-content">OUR SERVICES</h1>

      <div className="cards-container">
        {servicesData.map((service, index) => (
          <motion.div
            key={service.id}
            className="card"
            variants={childContainerVariant}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="card-icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;
