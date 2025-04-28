import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FlyZoneLogo from "../../assets/images/Fly-Zone-Logo.png";
import NextEventImg1 from "../../assets/images/next-event-1.svg";
import NextEventImg2 from "../../assets/images/next-event-2.svg";
<<<<<<< HEAD
import NextEventImg3 from "../../assets/images/next-event-3.svg";

<<<<<<< HEAD
=======
>>>>>>> aa68c80 (new-api-added)
=======
>>>>>>> d98dc2b (hook up cards)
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
}) => (
  <div
    className="event-card-1"
    style={{ backgroundImage: `url(${backgroundImage})` }}
  >
<<<<<<< HEAD
    <div className="d-flex flex-column justify-content-between h-100">
      <div className="d-flex flex-col justify-content-between align-items-start">
        <div className="text-side">
<<<<<<< HEAD
=======
    <div className="d-flex flex-column justify-content-between ">
      <div className="main-event-section">
        <div className="event-left">
>>>>>>> d98dc2b (hook up cards)
          <img
            src={FlyZoneLogo}
            alt="FlyZone"
            className="mb-2 event-img"
          />
<<<<<<< HEAD
          <h5 className="fw-bold">{event.name}</h5>
          <p className="text-muted mb-3">
            <strong>{formatDateRange(event.startDate, event.endDate)}</strong>
=======
          <img src={FlyZoneLogo} alt="FlyZone" className="mb-2" style={{ height: 25 }} />
          <h5 className="fw-bold event-name">{event.name}</h5>
          <p className="text-muted text-left-event">
            {formatDateRange(event.startDate, event.endDate)}
>>>>>>> aa68c80 (new-api-added)
=======
          <h3 className="event-h5">{event.name}</h3>
          <p className="mb-3">
            {formatDateRange(event.startDate, event.endDate)}
>>>>>>> d98dc2b (hook up cards)
          </p>
          <div className="d-flex flex-column flex-lg-row gap-2 event-buttons">
            <button className="btn  event-btn-1" onClick={onLearnMore}>
              Learn More
            </button>
            {!event.comingSoon && (
              <button
                className="btn event-btn-1 "
                id="event-btn-2"
                disabled={event.name?.includes("Burunu Boma")}
                onClick={onRegister}
              >
                Register
              </button>
            )}
          </div>
        </div>
        <div className="event-right">
          <img
            alt={event?.imageURL}
            src={event?.imageURL}
            className="event-image"
          />
        </div>
      </div>


    </div>
  </div>
);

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
<<<<<<< HEAD
      <div className="d-flex gap-2 flex-column flex-lg-row justify-content-center">
        {isLoading ? (
          <Loader />
        ) : (
          upcomingEvents?.map((event, index) => (
            <EventCard
              key={event.id || index}
              event={event}
              backgroundImage={nextEventImages[index % nextEventImages.length]}
              onLearnMore={() => navigate(`/tournaments/${event.slug}`)}
              onRegister={() => navigate(`/${event.slug}/register/${event.id}`)}
            />
          ))
        )}
=======
      <div className="container-md container-xxl my-5">
        <h1 className="leaderboard-h1 text-center mb-4">
          Stay Hooked on <span>What’s Next</span>
        </h1>
        <div className="d-flex gap-2 flex-column flex-lg-row justify-content-center">
          {isLoading ? (
            <Loader />
          ) : (
            upcomingEvents?.map((event, index) => (
              <EventCard
                key={event.id || index}
                event={event}
                backgroundImage={event.name === "Burunu Boma" ? NextEventImg1 : NextEventImg2}
                onLearnMore={() => navigate(`/tournaments/${event.slug}`)}
                onRegister={() => navigate(`/${event.slug}/register/${event.id}`)}
              />
            ))
          )}
        </div>
>>>>>>> aa68c80 (new-api-added)
      </div>
    </NextEventsWrapper>
  );
};

export default NextEvents;
