import React from "react";
import "./About_us.css";

import picture1 from "../../../../assets/images/about_us_1.png";
import picture2 from "../../../../assets/images/about_us_2.png";
import picture3 from "../../../../assets/images/about_us_3.png";

const About_us = ({ translations }) => {
  return (
    <div id="container_about_us">
      <div id="text">
        <h2>{translations.aboutTitle}</h2>
        <p className="text_content">{translations.aboutDescription1}</p>
        <p className="text_content">{translations.aboutDescription2}</p>
      </div>
      <div id="achives_wrapper">
        <div id="pictures_wrapper">
          <img src={picture1} alt="picture1" />
          <img src={picture2} alt="picture2" />
          <img src={picture3} alt="picture3" />
        </div>
        <div id="small_text_wrapper">
          <div className="micro_wrapper">
            <h6>1000</h6>
            <p>{translations.shareholders}</p>
          </div>
          <div className="micro_wrapper">
            <h6>#1</h6>
            <p>{translations.award}</p>
          </div>
          <div className="micro_wrapper">
            <h6>7</h6>
            <p>{translations.yearsOnMarket}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About_us;
