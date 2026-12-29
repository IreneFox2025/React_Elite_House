import "./Header.css";
import logo from "../../assets/images/logo.png";
import logo_dark from "../../assets/images/logo_dark.png";
import fb from "../../assets/images/icon_fb.png";
import fb_dark from "../../assets/images/icon_fb_dark.png";
import yt from "../../assets/images/icon_yt.png";
import yt_dark from "../../assets/images/icon_yt_dark.png";
import inst from "../../assets/images/icon_inst.png";
import inst_dark from "../../assets/images/icon_inst_dark.png";
import wa from "../../assets/images/icon_wa.png";
import sun from "../../assets/images/sun.png";
import moon from "../../assets/images/moon.png";


const Header = ({
  theme,
  toggleTheme,
  language,
  toggleLanguage,
  translations,
  setLanguage,
  openModal,
}) => {
  return (
    <header>
      <div className="bg">
        <div id="top_menu">
          <img
            src={theme === "light" ? logo : logo_dark}
            alt="logo"
            id="logo"
          />
          <ul id="list_menu" style={{ listStyleType: "none" }}>
            <li className="menu__item"><a href="#container_about_us">{translations.about}</a></li>
            <li className="menu__item"><a href="#container_objects">{translations.objects}</a></li>
            <li className="menu__item"><a href="#container_media">{translations.news}</a></li>
            <li className="menu__item"><a href="#container_promos">{translations.customerCare}</a></li>
            <li className="menu__item"><a href="#container_partners">{translations.payment}</a></li>
            <li className="menu__item"><a href="#container_offices">{translations.contacts}</a></li>
          </ul>

          <div id="contacts_menu">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="ru">RU</option>
              <option value="en">ENG</option>
            </select>
            <a href="https://www.facebook.com/">
              <img
                src={theme === "light" ? fb : fb_dark}
                alt="fb"
                width={18}
                height={18}
              />
            </a>
            <a href="https://www.youtube.com/">
              <img
                src={theme === "light" ? yt : yt_dark}
                alt="yt"
                width={27}
                height={18}
              />
            </a>
            <a href="https://www.instagram.com/">
              <img
                src={theme === "light" ? inst : inst_dark}
                alt="inst"
                width={18}
                height={18}
              />
            </a>
            <img src={wa} alt="wa" width={22} height={22} />
            <a href="tel:+0555 555 555" id="phone_link">
              0555 555 555
            </a>
            <button onClick={toggleTheme} className="themeButton">
              <img
                src={theme === "light" ? moon : sun}
                alt="Change theme"
                width={28}
                height={28}
              />
            </button>
          </div>
        </div>
        <button onClick={openModal} className={`order_btn ${language === "en" ? "english" : ""}`}>
          <span className="lines">
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </span>
          <span id="button_text">{translations.application}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
