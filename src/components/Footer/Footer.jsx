import React from "react";
import "./Footer.css";

import icon_1 from "../../assets/images/icon_1_foter.png";
import icon_2 from "../../assets/images/icon_2_foter.png";
import icon_3 from "../../assets/images/icon_3_footer.png";
import logo_footer from "../../assets/images/logo_footer.png";

const Footer = ({ translations }) => {
const footerSections = [
  { key: "footerAbout", link: "#container_about_us" },
  { key: "footerObjects", link: "#container_objects" },
  { key: "footerCameras", link: "#container_objects" },
  { key: "footerNews", link: "#container_media" },
  { key: "footerMedia", link: "#container_media" },
  { key: "footerVacancies", link: "#container_media" },
  { key: "footerCustomerCare", link: "#container_partners" },
];

const footerOtherLinks = [
  { key: "footerManagement", link: "#container_about_us" },
  { key: "footerAgency", link: "#container_offices" },
  { key: "footerPayment", link: "#container_offices" },
  { key: "footerBarter", link: "https://barter.kg" },
  { key: "footerContacts", link: "#container_offices" },
  { key: "footerSalesOffices", link: "#container_offices" },
];

  return (
    <footer>
      <div id="footer_bg">
        <div id="container_footer">
          <ul id="sections_links_footer" style={{ listStyleType: "none" }}>
            {footerSections.map((item) => (
              <li key={item.key}>
                <a href={item.link} className="footer_link">
                  {translations[item.key]}
                </a>
              </li>
            ))}
          </ul>
          <ul id="other_footer_links" style={{ listStyleType: "none" }}>
            {footerOtherLinks.map((item) => (
              <li key={item.key}>
                <a href={item.link} className="footer_link">
                  {translations[item.key]}
                </a>
              </li>
            ))}
          </ul>

          <div id="footer_contacts_wrapper">
            <div className="footer_text" id="adress">
              <p className="footer_text">{translations.footerAddress}</p> <p className="footer_text">{translations.footerAddressValue}</p>
            </div>
            <p className="footer_text" id="footer_phone">
              {translations.footerPhone} <a href="tel:+0555 555 555" className="footer_link" >{translations.footerPhoneValue1}</a>
              <a href="tel:+0312 463 434" className="footer_link">{translations.footerPhoneValue2}</a>
            </p>
            <div id="footer_icons_wrapper">
              <a href="https://www.facebook.com/">
              <img src={icon_1} width={18} height={18} alt="if" />
              </a>
               <a href="https://www.instagram.com/">
              <img src={icon_2} width={18} height={18} alt="if" />
              </a>
              <a href="https://www.youtube.com/">
              <img src={icon_3} width={27} height={18} alt="if" />
              </a>
            </div>
            <p className="footer_text" id="footer_email">
              {translations.footerEmail} <a href="mailto:elithouse@gmail.com" className="footer_link">elithouse@gmail.com</a> 
            </p>
          </div>
          <div id="logo_footer">
          <img
            src={logo_footer}
            width={99}
            height={40}
            alt="lf"
            
          />
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
