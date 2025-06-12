import React from "react";
import NextEvents from "./index.js";
import { useTranslation } from "react-i18next";

function StayHookedOnNextEvents() {
  const { t } = useTranslation();
  return (
    <div className="container-md container-xxl my-5">
      <h1 className="leaderboard-h1 text-center mb-4">
        {t("stayHooked")} <span>{t("whatNext")}</span>
      </h1>
      <NextEvents type="homepage" />
    </div>
  );
}

export default StayHookedOnNextEvents;
