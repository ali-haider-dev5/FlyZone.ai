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
import { useGetRegisterationsForTournamentMutation } from "../../features/Registration/api";
import { useSelector } from "react-redux";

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
  variant = "main",
}) => {
  const { t } = useTranslation();

  const isMain = variant === "main";

  return (
    <div
      className={`overflow-x-hidden d-flex flex-column ${
        isMain ? "event-card-1" : "event-card-2"
      }`}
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
              <h3 className={isMain ? "event-h5" : "sub-event-heading"}>
                {event.name}
              </h3>
              <p className={isMain ? "event-date mb-3" : "sub-event-date mb-3"}>
                {event.comingSoon
                  ? t("comingSoon")
                  : formatDateRange(event.startDate, event.endDate)}
              </p>
            </div>
            <div className="d-flex flex-column flex-sm-row gap-2 ">
              <button
                className={`btn event-btn-1 w-50 ${
                  isMain ? "event-button" : "sub-event-button"
                }`}
                onClick={onLearnMore}
              >
                {t("learnMore")}
              </button>
              {!event.comingSoon && new Date(event.endDate) > new Date() && (
                <button
                  className={`btn event-btn-1 w-50 ${
                    isMain ? "event-button" : "sub-event-button"
                  }`}
                  id="event-btn-2"
                  onClick={onRegister}
                >
                  {t("register")}
                </button>
              )}
            </div>
          </div>
          <div className={isMain ? "event-right" : "sub-event-right"}>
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

const NextEvents = ({ type = "homepage" }) => {
  const [getEvents, { isLoading }] = useGetAllTournamentEventMutation();
  const [getRegisteredEvents, { isLoading: isRegisteredLoading }] =
    useGetRegisterationsForTournamentMutation();

  const [eventData, setEventData] = useState([]);
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(4);
  const [expanded, setExpanded] = useState(false);
  const userData = useSelector((state) => state.user?.user);
  const { t } = useTranslation();
  // useEffect(() => {
  //   const fetchTournaments = async () => {
  //     try {
  //       const response = await getEvents();
  //       if (response?.data?.tournaments) {
  //         setEventData(response.data.tournaments);
  //       }
  //     } catch (err) {
  //       console.error("Error fetching tournaments:", err);
  //     }
  //   };

  //   fetchTournaments();
  // }, [getEvents]);
  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        let response;

        if (type === "available") {
          response = await getEvents();
          if (response?.data?.tournaments) {
            const futureEvents = response.data.tournaments.filter(
              (event) => new Date(event.endDate) > new Date()
            );
            setEventData(futureEvents);
          }
        } else if (type === "registered") {
          response = await getRegisteredEvents(userData?.id);
          if (response?.data?.registrations) {
            const normalized = response.data.registrations.map((reg) => ({
              ...reg.eventId,
              id: reg.eventId._id,
              slug: reg.eventId.slug || reg.eventId._id,
              registrationId: reg._id,
              teamMembers: reg.teamMembers,
              captain: reg.userId,
            }));
            setEventData(normalized);
          }
        } else if (type === "homepage") {
          response = await getEvents();
          if (response?.data?.tournaments) {
            setEventData(response.data.tournaments);
          }
        }
      } catch (err) {
        console.error("Error fetching tournaments:", err);
      }
    };

    fetchTournaments();
  }, [getEvents, getRegisteredEvents, type, userData?.id]);

  const today = new Date();

  const sortedEvents = [...eventData].sort(
    (a, b) => new Date(a.endDate) - new Date(b.endDate)
  );

  const nextEventIndex = sortedEvents.findIndex(
    (event) => new Date(event.endDate) > today
  );
  const nextEvent = nextEventIndex !== -1 ? sortedEvents[nextEventIndex] : null;

  const remainingEvents = sortedEvents
    .filter((_, i) => i !== nextEventIndex)
    .sort((a, b) => new Date(b.endDate) - new Date(a.endDate));

  const renderEventCard = (event, index, variant = "sub") => (
    <EventCard
      key={event.id || index}
      event={event}
      backgroundImage={nextEventImages[index % nextEventImages.length]}
      onLearnMore={() => navigate(`/tournaments/${event.slug}`)}
      onRegister={() => navigate(`/register/${event.id}`)}
      variant={variant}
    />
  );

  const getEventRows = (events) => {
    const rows = [];
    for (let i = 0; i < events.length; i += 2) {
      rows.push(events.slice(i, i + 2));
    }
    return rows;
  };

  return (
    <NextEventsWrapper>
      {(type === "registered" ? isRegisteredLoading : isLoading) ? (
        <Loader />
      ) : (
        <>
          {nextEvent && (
            <div className="d-flex justify-content-center mb-4">
              {renderEventCard(nextEvent, 0, "main")}
            </div>
          )}

          {getEventRows(
            expanded ? remainingEvents : remainingEvents.slice(0, 4)
          ).map((row, rowIndex) => (
            <div
              key={`row-${rowIndex}`}
              className="d-flex flex-column flex-lg-row gap-3 mb-3"
            >
              {row.map((event, index) =>
                renderEventCard(event, rowIndex * 2 + index + 1, "sub")
              )}
            </div>
          ))}
          {remainingEvents.length > 4 && (
            <div className="d-flex justify-content-center my-4">
              <button
                className="btn btn-outline-primary learn-more-btnn"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? t("showLess") : t("loadMore")}
              </button>
            </div>
          )}
        </>
      )}
    </NextEventsWrapper>
  );
};
export default NextEvents;
