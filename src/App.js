import React, { useState } from "react";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import "./App.css";
import ru from "../src/locales/ru";
import en from "./locales/en";

const App = () => {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("ru");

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
        />
        <Main translations={translations} theme={theme}/>
        <Footer translations={translations} />
      </div>
    </div>
  );
};

export default App;
