import React, { useEffect, useState } from "react";
import NextEvents from "./index.js";
import { useTranslation } from "react-i18next";
import { useGetAllTournamentEventMutation } from "../../features/tournaments/api.js";

function StayHookedOnNextEvents() {
  const { t } = useTranslation();
  const [getAllEvents] = useGetAllTournamentEventMutation();
  const [allEvents, setAllEvents] = useState([]);

  useEffect(() => {
    const fetchAllTournaments = async () => {
      try {
        const response = await getAllEvents();
        if (response?.data?.tournaments) {
          setAllEvents(response.data.tournaments);
        }
      } catch (err) {
        console.error("Error fetching all tournaments:", err);
      }
    };

    fetchAllTournaments();
  }, [getAllEvents]);

  return (
    <div className="container-md container-xxl my-5">
      <h1 className="leaderboard-h1 text-center mb-4">
        {t("stayHooked")} <span>{t("whatNext")}</span>
      </h1>
      <NextEvents type="homepage" eventData={allEvents} />
    </div>
  );
}

export default StayHookedOnNextEvents;
