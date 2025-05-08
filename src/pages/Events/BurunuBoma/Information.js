import React, { useEffect  , useState} from "react";
import { useTranslation } from "react-i18next";
import EventsNavbar from "../../../components/EventsNavbar";
import TournamentInfo from "../../../components/TornamentInfo";
import DaySchedule from "../../../components/DaySchedule";
import { formatDateRange } from '../../../utils/helpers'
import { useGetEventBySlugMutation } from "../../../features/user/api";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
const Information = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const parts = location.pathname.split("/");
  const slug = parts[2];
  const [EventDetail] = useGetEventBySlugMutation();
  const [event, setEvent] = useState(null)
  const fetchEvents = async () => {
    try {
      const response = await EventDetail(slug);
      if (response?.data?.success) {
        setEvent(response?.data?.tournament);
      }
    } catch (err) {
      console.log("Something went wrong while fetching tournaments.");
    }
  };

  useEffect(() => {
    fetchEvents()
  }, [slug])

  return (
    <div>
           <Helmet>
            <title> Information | Burunu Boma Tournament | FlyZone</title>
            <meta
              name="description"
              content="FlyZone powers sports and businesses with tailored IT, AI, and data solutions—enhancing operations, engagement, security, and long-term competitive growth."
            />
            <link rel="canonical" href="https://flyzone.ai/marketing" />
            <meta name="keywords" content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience" />
            <meta property="og:url" content="https://flyzone.ai/about-us" />
            <meta property="og:type" content="website" />
          </Helmet>
      <section className="whoo-open-hero-section">
        <EventsNavbar basePath="/events" links="burunuBoma" />
        <TournamentInfo
          title={event?.name}
          imgSrc={event?.imageURL}
          altText={event?.imageURL}
          date={formatDateRange(event?.startDate, event?.endDate)}
          description=
          {event?.description?.split("\n").map((line, idx) => (
            <p
              key={idx}
              dangerouslySetInnerHTML={{
                __html: line
                  .replace(/(May 2 to May 4, 2025)/g, "<b>$1</b>")
              }}
            />
          ))}
        />
      </section>
      <section className="schedule-section">
        <div className="container add-z-index">
          <div className="row g-4">
            <p id="chub-classic-para">
              <span>{t('lockSpot')}</span>
              {t('experienceFishing')}
              <b>{t('highlightOfYear')}</b>
            </p>
            {/* <DaySchedule
              title="Schedule Of Events"
              date="May 2nd to May 4th, 2025"
              events={[
                {
                  time: "4:00PM – 6:00PM",
                  text: "Registration and Bag Pick up",
                },
                { time: "6:00PM", text: "Captain’s Meeting" },
              ]}
            />
            <DaySchedule
              title="Day 1 Fishing"
              date="Saturday, May 3th 2025"
              events={[
                { time: "7:00AM", text: "Call for 'Lines In'" },
                { time: "4:00PM", text: "Lines OUT" },
                {
                  time: "6:00PM",
                  text: "All boats must be checked in or visible to the tournament officials",
                },
              ]}
            />
            <DaySchedule
              title="Day 2 Fishing"
              date="Sunday, May 4th 2025"
              events={[
                { time: "7:00AM", text: "Call for 'Lines In'" },
                { time: "4:00PM", text: "Lines OUT" },
                {
                  time: "6:00PM",
                  text: "All boats must be checked in or visible to the tournament officials",
                },
              ]}
            /> */}
          </div>
          {/* <div className="text-center mt-5">
            <p className="award-text">Awards ceremony 7:30PM</p>
          </div> */}
        </div>
      </section>
    </div>
  );
};

export default Information;
