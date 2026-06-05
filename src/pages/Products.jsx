import React from "react";
import vantagelogo from "../assets/images/vantage.png";
import youremit from "../assets/images/youRemit.png";
import pangisa from "../assets/images/pangisalogo.png";
import seed from "../assets/images/seedlogo.png";
import "./Products.css";

const Products = () => {
  /*const cards = [
    {
      img: vantagelogo,
      alt: "vantage-logo",
      text: "Nepserv Vantage is a web-based platform for all your microfinance needs",
    },
    {
      img: youremit,
      alt: "youRemit-logo",
      text: "YouRemit transfers money across platforms",
    },
    {
      img: pangisa,
      alt: "pangisa-logo",
      text: "Pangisa is a platform for hire and e-shops",
    },
    {
      img: seed,
      alt: "seed-logo",
      text: "Seed is a platform for agriculture needs",
    },
  ];*/

  return (
    <div className="products">
      <div className="header-products">OUR PRODUCTS</div>

      <div className="cards">
        {/* First set ov the cards*/}
        <div className="card-products">
          <img src={vantagelogo} alt="vantage-logo" />
          <p>
            Nepserv Vantage is a web-based platform for all your microfinance
            needs
          </p>
        </div>
        <div className="card-products">
          <img src={youremit} alt="youRemit-logo" />
          <p>YouRemit transfers money across platforms</p>
        </div>
        <div className="card-products">
          <img src={pangisa} alt="pangisa-logo" />
          <p>Pangisa is a platform for hire and e-shops</p>
        </div>
        <div className="card-products">
          <img src={seed} alt="seed-logo" />
          <p>Seed is a platform for agriculture needs</p>
        </div>

        {/* Duplicate set for thr loop */}
        <div className="card-products">
          <img src={vantagelogo} alt="vantage-logo" />
          <p>
            Nepserv Vantage is a web-based platform for all your microfinance
            needs
          </p>
        </div>
        <div className="card-products">
          <img src={youremit} alt="youRemit-logo" />
          <p>YouRemit transfers money across platforms</p>
        </div>
        <div className="card-products">
          <img src={pangisa} alt="pangisa-logo" />
          <p>Pangisa is a platform for hire and e-shops</p>
        </div>
        <div className="card-products">
          <img src={seed} alt="seed-logo" />
          <p>Seed is a platform for agriculture needs</p>
        </div>
      </div>
    </div>
  );
};

export default Products;
