import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import FlyZoneLogo from "../../assets/images/Fly-Zone-Logo.png";
import NextEventImg1 from "../../assets/images/next-event-1.svg";
import NextEventImg2 from "../../assets/images/next-event-2.svg";
import NextEventImg3 from "../../assets/images/next-event-3.svg";

import NextEventsWrapper from "./style";
import { formatDateRange } from "../../utils/helpers";
import { useGetAllTournamentEventMutation } from "../../features/tournaments/api";

const Loader = () => (
  <div className="loader-container">
    <span className="loader"></span>
  </div>
);

const nextEventImages = [NextEventImg1, NextEventImg2, NextEventImg3];

export const EventCard = ({
  event,
  backgroundImage,
  onRegister,
  onLearnMore,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className="event-card-1"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="d-flex flex-column justify-content-between">
        <div className="main-event-section">
          <div className="event-left d-flex flex-column justify-content-center gap-2">
            <div className="d-flex flex-column justify-content-center">
              <div className="event-img-div">
                <img
                  src={FlyZoneLogo}
                  alt="FlyZone"
                  className="mb-2 event-img"
                />
              </div>
              <h3 className="event-h5">{event.name}</h3>
              <p className="event-date mb-3">
                {formatDateRange(event.startDate, event.endDate)}
              </p>
            </div>
            <div className="d-flex flex-column flex-lg-row gap-2 ">
              <button
                className="btn event-btn-1 w-50 event-button"
                onClick={onLearnMore}
              >
                {t("learnMore")}
              </button>
              {!event.comingSoon && (
                <button
                  className="btn event-btn-1 w-50 event-button"
                  id="event-btn-2"
                  disabled={event.name?.includes("Burunu Boma")}
                  onClick={onRegister}
                >
                  {t("register")}
                </button>
              )}
            </div>
          </div>
          <div className="event-right">
            <img
              src={event?.imageURL}
              alt={event?.name}
              className="event-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const NextEvents = () => {
  const [getEvents, { isLoading }] = useGetAllTournamentEventMutation();
  const [eventData, setEventData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const response = await getEvents();
        if (response?.data?.tournaments) {
          setEventData(response.data.tournaments);
        }
      } catch (err) {
        console.error("Error fetching tournaments:", err);
      }
    };

    fetchTournaments();
  }, [getEvents]);

  const today = new Date();
  const upcomingEvents = eventData
    .filter((event) => new Date(event.endDate) > today)
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

  return (
    <NextEventsWrapper>
      <div className=" d-flex gap-2 flex-column flex-lg-row justify-content-center">
        {isLoading ? (
          <Loader />
        ) : (
          upcomingEvents
            .slice(0, 1)
            .map((event, index) => (
              <EventCard
                key={event.id || index}
                event={event}
                backgroundImage={
                  nextEventImages[index % nextEventImages.length]
                }
                onLearnMore={() => navigate(`/tournaments/${event.slug}`)}
                onRegister={() =>
                  navigate(`/${event.slug}/register/${event.id}`)
                }
              />
            ))
        )}
      </div>
    </NextEventsWrapper>
  );
};

export default NextEvents;
