
import React, { useState } from "react";
import { motion } from "framer-motion";
import "./contact.css";
import Emailicon from "../assets/images/Email-icon.png";
import phoneicon from "../assets/images/phone-icon.png";
import { FaFacebook, FaTiktok, FaTwitter, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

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
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      // Form is valid - handle submission here
      console.log("Form submitted:", formData);
      alert("Message sent successfully!");
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section>
      <div className="contact" style={{ minHeight: "100vh" }}>
        <div className="contact-section">
          {/* Header Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="contact-title">CONTACT US</h2>
          </motion.div>

          <div className="contact-grid">
            {/* Left Column - Contact Info */}
            <motion.div
              className="info-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={fadeInLeft}
            >
              <p>
                We'd love to hear from you. Fill out the form and we'll be in
                touch within 24 hours.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div variants={staggerItem} className="info-item">
                  <div className="info-icon">📍</div>
                  <h3 className="info-label">Location</h3>
                  <p className="info-value">
                    Plot 1-3 Coral Crescent, Lower Kololo Terrace, Kampala
                  </p>
                </motion.div>

                <motion.div variants={staggerItem} className="info-item">
                  <div className="info-icon">✉️</div>
                  <h3 className="info-label">Email</h3>
                  <p className="info-value">
                    support@nepserv.co.ug
                    <br />
                    info@nepserv.co.ug
                  </p>
                </motion.div>

                <motion.div variants={staggerItem} className="info-item">
                  <div className="info-icon">📞</div>
                  <h3 className="info-label">Phone</h3>
                  <p className="info-value">+256 393 236 376</p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Column - Form with Validation */}
            <motion.div
              className="form-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={fadeInRight}
            >
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="firstName">First name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="Lucky"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                    {errors.firstName && (
                      <span
                        className="error-message"
                        style={{ display: "block" }}
                      >
                        {errors.firstName}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="lastName">Last name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Daniel"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                    {errors.lastName && (
                      <span
                        className="error-message"
                        style={{ display: "block" }}
                      >
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="lucky@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && (
                    <span
                      className="error-message"
                      style={{ display: "block" }}
                    >
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+256 700 000 000"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  {errors.phone && (
                    <span
                      className="error-message"
                      style={{ display: "block" }}
                    >
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Hello, I'd like to..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                  {errors.message && (
                    <span
                      className="error-message"
                      style={{ display: "block" }}
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <motion.div
        className="footer-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={fadeInUp}
      >
        <div className="footer-grid">
          <motion.div variants={staggerItem} className="col1">
            <h3>NEPSERV</h3>
            <p>
              Plot 1-3 Coral Crescent
              <br />
              Lower Kololo Terrace, Kampala Uganda
              <br />
              Professionals you can trust
            </p>
          </motion.div>

          <motion.div variants={staggerItem} className="quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#products">Products</a>
              </li>
              <li>
                <a href="#partners">Partners</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem} className="Services">
            <h3>Our Services</h3>
            <ul>
              <li>Fintech solutions</li>
              <li>Web application development</li>
              <li>Mobile application development</li>
              <li>Enterprise Application Development</li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem} className="col2">
            <h3>Contact Us</h3>
            <div className="contact-info-row">
              <img src={Emailicon} alt="Email" />
              <p>
                support@nepserv.co.ug
                <br />
                info@nepserv.co.ug
              </p>
            </div>
            <div className="contact-info-row option">
              <img src={phoneicon} alt="Phone" />
              <p>+256 393 236 376</p>
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="last-grid">
            <div className="col3">
              <p>
                © Copyright 2026. All Rights Reserved — NEPSERV Consults Ltd
              </p>
            </div>
            <div className="col4">
              <a
                href="https://www.facebook.com/people/Nepserv-Consults-Ltd/100066730280868/"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.tiktok.com/@nepservconsultslimited"
                target="_blank"
                rel="noreferrer"
              >
                <FaTiktok />
              </a>
              <a href="https://x.com/NepServ" target="_blank" rel="noreferrer">
                <FaTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/nepserv"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;