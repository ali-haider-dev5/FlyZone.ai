import { useEffect, useState } from "react";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import Select from "../Select";

const languageOptions = [
  { label: "English", value: "en" },
  { label: "العربية", value: "ar" },
{ label: "日本語", value: "ja" },

];

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");

  useEffect(() => {
    i18next.changeLanguage(language);
    document.body.dir = i18n.dir(language);
    localStorage.setItem("language", language);
  }, [language, i18n]);

  const handleLanguageChange = (selected) => {
    setLanguage(selected.value);
  };

  return (
    <div className="me-4">

      <Select
        value={languageOptions.find((opt) => opt.value === language)}
        onChange={handleLanguageChange}
        options={languageOptions}
      />
    </div>
  );
};

export default LanguageSelector;
