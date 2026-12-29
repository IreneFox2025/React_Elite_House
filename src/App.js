import React, { useState } from "react";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import "./App.css";
import ru from "../src/locales/ru";
import en from "./locales/en";
import ModalWindow from "./components/ModalWindow/ModalWindow";

const App = () => {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("ru");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const translations = language === "ru" ? ru : en;

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ru" ? "en" : "ru"));
  };

  return (
    <div>
      <div className={theme === "light" ? "light" : "dark"}>
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          setLanguage={setLanguage}
          language={language}
          toggleLanguage={toggleLanguage}
          translations={translations}
          openModal={openModal}
        />
        <Main translations={translations} theme={theme} />
        <Footer translations={translations} />
        <ModalWindow
          isModalOpen={isModalOpen}
          closeModal={closeModal}
          translations={translations}
          theme={theme}
        />
      </div>
    </div>
  );
};

export default App;
