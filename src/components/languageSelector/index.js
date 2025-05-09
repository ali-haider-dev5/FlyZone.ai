import { useEffect, useState } from "react";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import Select from "../Select";

const languageOptions = [
  { label: "English", value: "en" },
  { label: "العربية", value: "ar" },
  { label: "日本語", value: "ja" },
];

const countryToLang = {
  SA: "ar",
  JP: "ja",
  US: "en",
};

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("language");

    if (savedLang) {
      setLanguage(savedLang);
    } else {
      fetch("http://ip-api.com/json")
        .then((res) => res.json())
        .then((data) => {
          const countryCode = data.countryCode;
          const detectedLang = countryToLang[countryCode] || "en";
          setLanguage(detectedLang);
        })
        .catch(() => {
          setLanguage("en");
        });
    }
  }, []);

  useEffect(() => {
    if (language) {
      i18next.changeLanguage(language);
      document.body.dir = i18n.dir(language);
    }
  }, [language, i18n]);

  const handleLanguageChange = (selected) => {
    const selectedLang = selected.value;
    setLanguage(selectedLang);
    localStorage.setItem("language", selectedLang);
  };

  return (
    <div className="me-4">
      <Select
        value={languageOptions.find((opt) => opt.value === language)}
        onChange={handleLanguageChange}
        options={languageOptions}
        isDisabled={!language}
      />
    </div>
  );
};

export default LanguageSelector;
