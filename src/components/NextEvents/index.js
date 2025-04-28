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

// Loader component
const Loader = () => (
  <div className="loader-container">
    <span className="loader"></span>
  </div>
);

// Background images array
const nextEventImages = [NextEventImg1, NextEventImg2, NextEventImg3];

// EventCard component
export const EventCard = ({ event, backgroundImage, onRegister, onLearnMore }) => {
  const { t } = useTranslation();

  return (
    <div
      className="event-card"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="d-flex flex-column justify-content-between h-100">
        <div className="d-flex flex-column justify-content-between align-items-start">
          <div className="text-side">
            <img
              src={FlyZoneLogo}
              alt="FlyZone"
              className="mb-2"
              style={{ height: 25 }}
            />
            <h5 className="fw-bold">{event.name}</h5>
            <p className="text-muted mb-3">
              <strong>{formatDateRange(event.startDate, event.endDate)}</strong>
            </p>
          </div>
          <img
            alt={event?.imageURL || "Event Image"}
            src={event?.imageURL}
            className="event-image"
          />
        </div>

        <div className="d-flex gap-2 event-buttons">
          <button className="btn btn-outline-dark btn-sm" onClick={onLearnMore}>
            {t('learnMore')}
          </button>
          {!event.comingSoon && (
            <button
              className="btn btn-dark btn-sm"
              disabled={event.name?.includes("Burunu Boma")}
              onClick={onRegister}
            >
              {t('register')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// NextEvents component
const NextEvents = () => {
  const [getEvents, { isLoading }] = useGetAllTournamentEventMutation();
  const [eventData, setEventData] = useState([]);
  const { t } = useTranslation();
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
      <div className="d-flex gap-2 flex-column flex-lg-row justify-content-center">
        {isLoading ? (
          <Loader />
        ) : (
          upcomingEvents.map((event, index) => (
            <EventCard
              key={event.id || index}
              event={event}
              backgroundImage={nextEventImages[index % nextEventImages.length]}
              onLearnMore={() => navigate(`/tournaments/${event.slug}`)}
              onRegister={() => navigate(`/${event.slug}/register/${event.id}`)}
            />
          ))
        )}
      </div>
    </NextEventsWrapper>
  );
};

export default NextEvents;
