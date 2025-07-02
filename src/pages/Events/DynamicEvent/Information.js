import { useEffect } from "react";
import EventsNavbar from "../../../components/EventsNavbar";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import TournamentInfo from "../../../components/TornamentInfo";
import DaySchedule from "../../../components/DaySchedule";
import { useLocation } from "react-router-dom";
import { formatDateRange, formatFullDate } from "../../../utils/helpers";
import { useTranslation } from "react-i18next";
import { useGetEventBySlugMutation } from "../../../features/user/api";
import { useEvent } from "./EventContext";
import AwardLine from "../../../assets/images/award-dinner.svg";
import { formatLocalTime, getShortTimeZone } from "../../../utils/helpers";

const EventInformation = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const paymentStatus = location.state?.paymentStatus || "";
  const parts = location.pathname.split("/");
  const slug = parts[2];
  const [fetchBySlug] = useGetEventBySlugMutation();
  const { event, setEvent } = useEvent();

  const validScheduleItems = Array.isArray(event?.scheduleOfEvents)
    ? event.scheduleOfEvents.filter(
        (item) => item?.label?.trim() && item?.value?.trim()
      )
    : [];

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const response = await fetchBySlug(slug).unwrap();

        if (response?.success && response.tournament) {
          setEvent(response.tournament);
        }
      } catch (err) {
        console.error("Error fetching event by slug:", err);
      }
    };
    loadEvent();
  }, [slug]);

  if (!event) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "700px" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <section className="whoo-open-hero-section">
        <img className="wahoo-bg" src={EventInformationBg} alt="background" />
        <EventsNavbar paymentStatus={paymentStatus} />
        <TournamentInfo
          title={event.name}
          imgSrc={event.imageURL}
          tournamentImgSrc={event.tournamentImageURL}
          altText={event.name}
          date={formatDateRange(event.startDate, event.endDate)}
          description={event.description.split("\n").map((line, idx) => (
            <p key={idx} dangerouslySetInnerHTML={{ __html: line }} />
          ))}
        />
      </section>
      {(event.scheduleOfEvents?.length > 2 ||
        (Array.isArray(event.eventDays) && event.eventDays.length > 0) ||
        (Array.isArray(event.awardsCeremony) &&
          event.awardsCeremony.length > 0)) && (
        <section className="schedule-section">
          <div className="container add-z-index">
            <div className="row g-4">
              <p id="chub-classic-para">
                <span>{t("secureYourSpotToday")}</span> and make memories that
                will last a lifetime.{" "}
                <b>Let's make this {event.name} adventure!</b>
              </p>

              {/* Schedule of Events (if valid) */}
              {validScheduleItems.length >= 2 && (
                <DaySchedule
                  title="Schedule Of Events"
                  date={formatDateRange(event.startDate, event.endDate)}
                  events={validScheduleItems
                    .filter((item) => item.label !== "Date")
                    .map((item) => ({
                      time: formatLocalTime(item.value, event.timeZone),
                      text: item.label,
                    }))}
                />
              )}

              {/* Fishing Days (if valid) */}
              {Array.isArray(event.eventDays) &&
                event.eventDays.length > 0 &&
                event.eventDays.map((day, idx) => {
                  const validEvents = [
                    day.linesIn && {
                      time: formatLocalTime(day.linesIn, event.timeZone), // Pass timeZone
                      text: "Call for 'Lines In'",
                    },
                    day.linesOut && {
                      time: formatLocalTime(day.linesOut, event.timeZone), // Pass timeZone
                      text: "Lines OUT",
                    },
                    day.boatsBack && {
                      time: formatLocalTime(day.boatsBack, event.timeZone), // Pass timeZone
                      text: "All boats must be back in channel marker lines",
                    },
                    day.scaleOpen && {
                      time: formatLocalTime(day.scaleOpen, event.timeZone), // Pass timeZone
                      text: "Scale closes",
                    },
                  ].filter(Boolean);

                  return validEvents.length > 0 ? (
                    <DaySchedule
                      key={idx}
                      title={`Day ${idx + 1} Fishing`}
                      date={formatFullDate(day.date)}
                      events={validEvents}
                    />
                  ) : null;
                })}
            </div>
          </div>

          {/* Awards Ceremony (if valid) */}
          {Array.isArray(event.awardsCeremony) &&
            event.awardsCeremony.length > 0 &&
            event.awardsCeremony.some((item) => item?.value?.trim()) && (
              <div className="award-dinner container">
                <p className="award-text">
                  <strong>Awards Ceremony: </strong>
                  {event.awardsCeremony
                    .filter((item) => item?.value?.trim())
                    .map((item, index) => (
                      <div key={index} className="text-black">
                        {item.label === "Time" ? (
                          `${item.label}: ${formatLocalTime(
                            item.value,
                            event.timeZone
                          )}` // Pass timeZone
                        ) : (
                          <span
                            dangerouslySetInnerHTML={{ __html: item.value }}
                          />
                        )}
                      </div>
                    ))}
                </p>
              </div>
            )}
        </section>
      )}
      {Array.isArray(event.dinnerCeremony) &&
        event.dinnerCeremony.length > 0 &&
        event.dinnerCeremony.some((item) => item?.value?.trim()) && (
          <div className="award-dinner container">
            <h1>Dinner</h1>
            <img src={AwardLine} alt="decorative line" />
            <div className="mt-5">
              {event.dinnerCeremony
                .filter((item) => item?.value?.trim())
                .map((item, index) => (
                  <div key={index}>
                    {item.label === "Time" ? (
                      `${item.label}: ${formatLocalTime(
                        item.value,
                        event.timeZone
                      )}` // Pass timeZone
                    ) : (
                      <span dangerouslySetInnerHTML={{ __html: item.value }} />
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default EventInformation;
