import React, { useState } from "react";
import "./Our_offices.css";
import Map from "./Map/Map";

const Our_offices = ({ translations, theme }) => {

  return (
    <div id="container_offices">
      <h2 id="offices_title">{translations.officesTitle}</h2>
      <Map translations={translations} theme={theme} />
    </div>
  );
};

export default Our_offices;
