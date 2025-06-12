import React, { useState, useEffect } from "react";
import { TournamentsWrapper } from "./style";
import NextEvents from "../../NextEvents";
import { useGetRegisterationsForTournamentMutation } from "../../../features/Registration/api";
import { useGetAllTournamentEventMutation } from "../../../features/tournaments/api";
import { useSelector } from "react-redux";
import EventDetails from "./EventDetails";

function Tournaments({ profileType }) {
  const [getRegisteredEvents] = useGetRegisterationsForTournamentMutation();
  const [getAllEvents] = useGetAllTournamentEventMutation();
  const userData = useSelector((state) => state.user?.user);
  const [selectedEventId, setSelectedEventId] = useState(null);

  const [registeredTournaments, setRegisteredTournaments] = useState([]);
  const [availableTournaments, setAvailableTournaments] = useState([]);

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const regRes = await getRegisteredEvents(userData?.id);
        if (regRes?.data?.registrations) {
          const regMapped = regRes.data.registrations.map((reg) => ({
            ...reg.eventId,
            id: reg.eventId._id,
            slug: reg.eventId.slug || reg.eventId._id,
            registrationId: reg._id,
            teamMembers: reg.teamMembers,
            captain: reg.userId,
            paymentStatus: reg.paymentStatus || "",
          }));
          setRegisteredTournaments(regMapped);
        }

        const allRes = await getAllEvents();
        if (allRes?.data?.tournaments) {
          const futureOnly = allRes.data.tournaments.filter(
            (event) => new Date(event.endDate) > new Date()
          );
          setAvailableTournaments(futureOnly);
        }
      } catch (error) {
        console.error("Error fetching tournaments", error);
      }
    };

    if (userData?.id) {
      fetchTournaments();
    }
  }, [userData?.id, getRegisteredEvents, getAllEvents]);

  const handleEventDetail = (eventId) => {
    setSelectedEventId(eventId);
  };

  return (
    <TournamentsWrapper>
      <div className="tournament-main d-flex flex-column">
        <div className="tournament-headings d-flex flex-column">
          <div className="tournament-title">Tournaments</div>
          <div className="tournament-content">
            Here you can see available tournaments
          </div>
        </div>

        {selectedEventId ? (
          <EventDetails
            eventId={selectedEventId}
            eventData={registeredTournaments}
            goBack={() => setSelectedEventId(null)}
          />
        ) : (
          <>
            {profileType === "captain" && (
              <div className="tournaments-card d-flex flex-column justify-content-center">
                <div className="tournament-card-heading">
                  Registered Tournaments
                </div>
                <div className="tournaments-card-content">
                  <NextEvents
                    type="registered"
                    eventData={registeredTournaments}
                    eventDetailHandler={handleEventDetail}
                  />
                </div>
              </div>
            )}

            <div className="tournaments-card d-flex flex-column justify-content-center ">
              <div className="tournament-card-heading">
                Available Tournaments
              </div>
              <div className="tournaments-card-content">
                <NextEvents type="available" eventData={availableTournaments} />
              </div>
            </div>
          </>
        )}
      </div>
    </TournamentsWrapper>
  );
}

export default Tournaments;
