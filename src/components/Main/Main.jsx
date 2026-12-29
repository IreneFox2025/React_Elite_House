import React from "react";
import About_us from "./Sections/About_us/About_us";
import Objects from "./Sections/Objects/Objects";
import Promos from "./Sections/Promos/Promos";
import Media from "./Sections/Media/Media";
import Our_offices from "./Sections/Our_offices/Our_offices";
import Our_partners from "./Sections/Our_partners/Our_partners";


const Main = ({ translations, theme }) => {
  return (
    <main>
      <About_us translations={translations}/>
      <Objects translations={translations} theme={theme} />
      <Promos translations={translations} />
      <Media translations={translations} />
      <Our_offices translations={translations} theme={theme}/>
      <Our_partners translations={translations} />
    </main>
  );
};

export default Main;
