import React from "react";
import "./Objects.css";

import render_1 from "../../../../assets/images/render_1.png";
import sigil_1 from "../../../../assets/images/sigil_1_6.png";
import sigil_1_dark from "../../../../assets/images/sigil_1_dark.png";
import geo from "../../../../assets/images/geo.png";
import geo_dark from "../../../../assets/images/geo_dark.png";
import render_2 from "../../../../assets/images/render_2.png";
import sigil_2 from "../../../../assets/images/sigil_2_3.png";
import sigil_2_dark from "../../../../assets/images/sigil_2_dark.png";

import render_3 from "../../../../assets/images/render_3.png";
import render_4 from "../../../../assets/images/render_4.png";
import sigil_4 from "../../../../assets/images/sigil_4.png";
import sigil_4_dark from "../../../../assets/images/sigil_3_dark.png";

import render_5 from "../../../../assets/images/render_5.png";
import sigil_5 from "../../../../assets/images/sigil_5.png";
import sigil_5_dark from "../../../../assets/images/sigil_4_dark.png";

import render_6 from "../../../../assets/images/render_6.png";

const Objects = ({ translations, theme }) => {
  const icons = {
    light: {
      location: geo,
    },
    dark: {
      location: geo_dark,
    },
  };

  const cards = [
    {
      id: 1,
      name: "alexandria",
      address: "addressAlexandria",
      image: render_1,
      logoLight: sigil_1,
      logoDark: sigil_1_dark,
    },
    {
      id: 2,
      name: "elClassic",
      address: "addressElClassic",
      image: render_2,
      logoLight: sigil_2,
      logoDark: sigil_2_dark,
      logoWidth: "34px",
      logoHeight: "40px",
    },
    {
      id: 3,
      name: "elClassicPlus",
      address: "addressElClassic",
      image: render_3,
      logoLight: sigil_2,
      logoDark: sigil_2_dark,
      logoWidth: "34px",
      logoHeight: "40px",
    },
    {
      id: 4,
      name: "italianQuarter",
      address: "addressItalianQuarter",
      image: render_4,
      logoLight: sigil_4,
      logoDark: sigil_4_dark,
      logoWidth: "47px",
      logoHeight: "31px",
    },
    {
      id: 5,
      name: "asanbayOrdo",
      address: "addressAsanbayOrdo",
      image: render_5,
      logoLight: sigil_5,
      logoDark: sigil_5_dark,
      logoWidth: "52px",
      logoHeight: "40px",
    },
    {
      id: 6,
      name: "continental",
      address: "addressContinental",
      image: render_6,
      logoLight: sigil_1,
      logoDark: sigil_1_dark,
    },
  ];

  return (
    <div id="container_objects">
      <div id="tabs">
        <h2>{translations.objectsTitle}</h2>
        <ul id="objects_menu">
          <li className="object_menu_button">
            <a href="#" className="objects_menu_item">
              {" "}
              {translations.tabNew}
            </a>
          </li>
          <li className="object_menu_button">
            <a href="#" className="objects_menu_item">
              {translations.tabUnderConstruction}
            </a>{" "}
          </li>
          <li className="object_menu_button">
            <a href="#" className="objects_menu_item">
              {translations.tabCompleted}
            </a>
          </li>
        </ul>
      </div>
      <div id="cards_wrapper">
        {cards.map((card) => (
          <div key={card.id} className="card">
            <img src={card.image} alt={translations[card.name]} />
            <div className="card_content">
              <h3 className="card_title">{translations[card.name]}</h3>
              <img
                src={theme === "light" ? card.logoLight : card.logoDark}
                alt="sigil"
                className="sigil"
                style={{
                  width: card.logoWidth || "45px",
                  height: card.logoHeight || "45px",
                  objectFit: "contain",
                }}
              />
              <div className="card__divider"></div>
              <div className="card_location">
                <img src={icons[theme].location} alt="geo" className="geo" />
                {translations[card.address]}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Objects;
