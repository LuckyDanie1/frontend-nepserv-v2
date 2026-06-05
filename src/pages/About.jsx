import React from "react";
import missionlogo from "../assets/images/missionlogo.png";
import visionlogo from "../assets/images/visionlogo.png";
import circle from "../assets/images/circle.png";
import "./About.css";

const About = () => {
  return (
    <div className="About">
      <div className="header-about">
        <h2>ABOUT US</h2>
      </div>

      <div className="first-content">
        Nepserv Consults Limited is an SPV (Special Purpose Vehicle) entity in
        Uganda, serving the Ugandan ﬁnancial market but tailored to serve the
        global market as well. This Entity was formed through a joint
        partnership between Service Cops Limited and Neptune Software Group. The
        formulation of this entity was driven towards the achievement of a key
        component in the Five-year strategic plan of the two companies, i.e. To
        stay ahead by creating more, eﬃcient and better self-sustaining
        innovative products, business models and solutions that are capable of
        solving real world problems, improvement of service delivery and
        promotion of value.
      </div>

      <div className="About-icons">
        <div className="icon icon1">
          <img src={missionlogo} alt="mission-logo" />
          <h3>MISSION</h3>
          <p>Developing value oriented business solutions.</p>
        </div>

        <div className="icon icon2">
          <img src={visionlogo} alt="visionlogo" />
          <h3>VISION</h3>
          <p>Creating technology for everyday use.</p>
        </div>

        <div className="icon icon3">
          <img src={circle} alt="circle" />
          <h3>CORE VALUES</h3>
          <ul>
            <li>People </li>
            <li>Innovation</li>
            <li>Excellence</li>
          </ul>
        </div>
      </div>

      <div className="second-content">
        <h2>OUR EXPERTISE</h2>

        <p>
          The ﬁrm specializes in developing innovative proprietary technology
          platforms that are targeted to drive value to ecosystems rather than
          one-oﬀ customers for a single market segment. The platforms and the
          technology solutions are made to serve millions of customers in the
          Financial Services sector nationally, regionally and at global level.
          Nepserve Consults Limited aims at discovering gaps, challenges and
          problems being experienced by players in the various sectors of the
          country, at national, regional and global Level. It then seeks to
          provide solutions Through its experienced teams and knowledge that
          improve processes and provide value, Our Solutions such as YouRemit,
          Nepserv Vantage are currently serving over 5 million customers in the
          Banking and Financial Services sector in the East Africa and global
          market.
        </p>
      </div>

      <div className="third-content">
        <div className="third-content-header">
          {" "}
          WHY CHOOSE NEPSERV YOU ASK ?
        </div>
        <div>
          <h2>Quality</h2>
          <p>At NepServ we ensure quality in all our products and services</p>
        </div>

        <div>
          <h2>Experience/Expertise</h2>
          <p className="lastp">
            The combination of working with our partners and our technological
            expects postion us to stand out from all other fintech companies
            around the globe.
          </p>
        </div>
      </div>

      <div className="stats">
        <div className="stat stat1">
          <h2>1M+</h2>
          <p>Plus Clients</p>
        </div>

        <div className="stat stat2">
          <h2>24</h2>
          <p>Hour Support</p>
        </div>

        <div className="stat stat3">
          <h2>4+</h2>
          <p>Plus Strategic Partners</p>
        </div>
      </div>
    </div>
  );
};

export default About;
