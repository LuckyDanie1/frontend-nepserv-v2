import React from "react";
import "./contact.css";
import Emailicon from "../assets/images/Email-icon.png";
import phoneicon from "../assets/images/phone-icon.png";
import { FaFacebook, FaTiktok, FaTwitter, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section>
      
      <div className="contact" style={{ minHeight: "100vh" }}>
        <div className="contact-section">
         
          <h2 className="contact-title">CONTACT US</h2>


          <div className="contact-grid">
            
            <div className="info-col">
              <p>
                We'd love to hear from you. Fill out the form and we'll be in
                touch within 24 hours.
              </p>

              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h3 className="info-label location ">Location</h3>
                  <p className="info-value">
                    Plot 1-3 Coral Crescent, Lower Kololo Terrace, Kampala
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h3 className="info-label">Email</h3>
                  <p className="info-value">support@nepserv.co.ug</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h3 className="info-label">Phone</h3>
                  <p className="info-value">+256 393 236 376</p>
                </div>
              </div>
            </div>

            
            <div className="form-col">
              <div className="form-row">
                <div className="field">
                  <label htmlFor="fname">First name</label>
                  <input id="fname" type="text" placeholder="Lucky" />
                </div>
                <div className="field">
                  <label htmlFor="lname">Last name</label>
                  <input id="lname" type="text" placeholder="Daniel" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="lucky@example.com" />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="tel" placeholder="+256 700 000 000" />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Hello, I'd like to..." />
              </div>

              <button className="submit-btn">Send Message</button>
            </div>
          </div>
        </div>
      </div>

      
      <div className="footer-section">
        <div className="footer-grid">
          {/* Col 1: Brand */}
          <div className="col1">
            <h3>NEPSERV</h3>
            <p>
              Plot 1-3 Coral Crescent
              <br />
              Lower Kololo Terrace, Kampala Uganda
              <br />
              Professionals you can trust
            </p>
          </div>

          
          <div className="col2">
            <div className="contact-info-row">
              <img src={Emailicon} alt="Email" />
              <p>
                support@nepserv.co.ug
                <br />
                info@nepserv.co.ug
              </p>
            </div>
            <div className="contact-info-row">
              <img src={phoneicon} alt="Phone" />
              <p>+256 393 236 376</p>
            </div>
          </div>

          
          <div className="last-grid">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
