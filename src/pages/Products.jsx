import React from "react";
import { motion } from "framer-motion";
import vantagelogo from "../assets/images/vantage.png";
import youremit from "../assets/images/youRemit.png";
import pangisa from "../assets/images/pangisalogo.png";
import seed from "../assets/images/seedlogo.png";
import angage from "../assets/images/angage.webp";
import banka from "../assets/images/banka logo.png";
import volt from "../assets/images/volt.png";
import surveil from "../assets/images/surveil.png";
import healthpal1 from "../assets/images/healthpal1.png";
import "./Products.css";

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const childContainerVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeIn" },
  },
};

const products = [
  {
    img: vantagelogo,
    alt: "vantage-logo",
    title: "Vantage",
    description:
      "For Sacco's, MFIs loan automation Report and Appliance."
  },
  {
    img: youremit,
    alt: "youremit-logo",
    title: "YouRemit",
    description:
      "For money transfers"
  },
  {
    img: pangisa,
    alt: "pangisa-logo",
    title: "Pangisa",
    description:
      "Online shopping site"
  },
  {
    img: seed,
    alt: "seed-logo",
    title: "Seed",
    description:
      "Digital farming for coperatives farmers"
  },
  {
    img: angage,
    alt: "angage-logo",
    title: "Angage",
    description:
      "Customer surport system",
  },
  {
    img: banka,
    alt: "banka-logo",
    title: "Banka",
    description:
      "Agency banking for Banks MFI Agents",
  },
  {
    img: volt,
    alt: "volt-logo",
    title: "Volt",
    description:
      "For energy and Fuel system.",
  },
  {
    img: surveil,
    alt: "surveil-logo",
    title: "Surveil",
    description:
      "System Management company Operations",
  },
  {
    img: healthpal1,
    alt: "healthpal-logo",
    title: "HealthPal",
    description:
      "Hospital and clinical system.",
  },
];

const Products = () => {
  return (
    <motion.div
      className="products"
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
    >
      <h1 className="header-products">OUR PRODUCTS</h1>
      <motion.div className="cards-products">
        {products.map((product, index) => (
          <motion.div
            className="card-product"
            key={index}
            variants={childContainerVariant}
            whileHover={{ y: -8 }}
          >
            <div className="product-image-wrapper">
              <img src={product.img} alt={product.alt} />
            </div>
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">{product.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Products;