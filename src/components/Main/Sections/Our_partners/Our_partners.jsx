import React from "react";
import "./Our_partners.css";
import partner from "../../../../assets/images/partner.png";

const Our_partners = ({ translations }) => {
  const partners = [
    { id: 1, image: partner },
    { id: 2, image: partner },
    { id: 3, image: partner },
    { id: 4, image: partner },
    { id: 5, image: partner },
  ];
  return (
    <div id="container_partners">
      <h2>{translations.partnersTitle}</h2>
      <div id="partners_wrapper">
        {partners.map((item) => (
          <div className="partner" key={item.id}>
            <img src={item.image} alt="partner" />
            <p className="partner_text">{translations.learnMore}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Our_partners;
