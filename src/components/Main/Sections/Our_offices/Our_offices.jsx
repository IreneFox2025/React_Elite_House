import React, { useState } from "react";
import "./Our_offices.css";
import Map from "./Map/Map";

const Our_offices = ({ translations, theme }) => {
  const [selectedOffice, setSelectedOffice] = useState(null);

  return (
    <div id="container_offices">
      <h2 id="offices_title">{translations.officesTitle}</h2>
      <Map translations={translations} theme={theme} onOfficeSelect={setSelectedOffice} />

      <div id="office_card_wrapper">
        {selectedOffice && (
          <>
            <img
              src={selectedOffice.photo}
              alt="Office"
              className="office_card_photo"
            />
            <p className="office_adress">
              {translations.officeAddress}{" "}
              {translations[selectedOffice.addressKey]}
            </p>

            <div id="offices_card__divider"></div>

            <div id="office_contacts">
              <p className="office_phones">
                {translations.officePhone}{translations.officePhoneValue}
              </p>

              <p className="office_phones">
                {translations.officeSchedule} {translations.officeScheduleValue}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Our_offices;
