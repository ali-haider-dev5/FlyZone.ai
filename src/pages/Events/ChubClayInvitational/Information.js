import React , {useState , useEffect} from "react";
import { useTranslation } from "react-i18next";
import ChubClayInvitationsImage from "../../../assets/images/Chub-Cay-Invitational.png";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import TournamentInfo from "../../../components/TornamentInfo";
import EventsNavbar from "../../../components/EventsNavbar";
import AwardLine from "../../../assets/images/award-dinner.svg";
import DaySchedule from "../../../components/DaySchedule";
import { useLocation } from "react-router-dom";
import { formatDateRange } from '../../../utils/helpers'
import { useGetEventBySlugMutation } from "../../../features/user/api";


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
      <section className="whoo-open-hero-section">
        <img className="wahoo-bg" src={EventInformationBg} alt="fish" />
        <EventsNavbar basePath="/events" links="chubClayInvitational" />
        <TournamentInfo
          title= {event?.name}
          imgSrc={event?.imageURL}
          altText={event?.imageURL}
          date={formatDateRange(event?.startDate , event?.endDate)}
          description=
          {event?.description?.split("\n").map((line, idx) => (
            <p
              key={idx}
              dangerouslySetInnerHTML={{
                __html: line
                  .replace(/(Chub Cay Marina and Resort)/g, "<strong>$1</strong>")
                  .replace(/(April 11 to April 13, 2025)/g, "<b>$1</b>")
              }}
            />
          ))}
          
            
           
          
        />
      </section>
      <section className="schedule-section">
        <div className="container add-z-index">
          <div className="row g-4">
            <p id="chub-classic-para">
              <span>{t('secureYourSpotToday')}</span> and make memories that will
              last a lifetime.{" "}
              <b>Let's make this Chub Cay Invitational a real adventure!</b>
            </p>

            <DaySchedule
              title="Schedule Of Events"
              date="April 11th to April 13th, 2025"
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
              date="Saturday, April 12th 2025"
              events={[
                { time: "8:00AM", text: "Call for 'Lines In'" },
                { time: "3:00PM", text: "Lines OUT" },
                {
                  time: "5:00PM",
                  text: "All boats must be back in channel marker lines",
                },
                { time: "5:30PM", text: "Scale closes" },
              ]}
            />

            <DaySchedule
              title="Day 2 Fishing"
              date="Sunday, April 13th 2025"
              events={[
                { time: "8:00AM", text: "Call for 'Lines In'" },
                { time: "3:00PM", text: "Lines OUT" },
                {
                  time: "5:00PM",
                  text: "All boats must be back in channel marker lines",
                },
                { time: "5:30PM", text: "Scale closes" },
              ]}
            />
          </div>
          <div className="text-center mt-5">
            <p className="award-text">Awards ceremony 7:00PM</p>
          </div>
        </div>
      </section>
      <div className="award-dinner container">
        <h1>Dinner</h1>
        <img src={AwardLine} alt="no-line" />
        <p className="mt-5">
          <b className="bold-text">6:00 p.m. – 9:00 p.m.</b> Complimentary
          buffet dinner for tournament entrants at{" "}
          <b className="bold-text">Clubhouse Restaurant</b>. In order to best
          accommodate everyone, a maximum of <b>6 GUESTS PER BOAT </b> are
          welcome to attend. Dinner starts at
          <b className="bold-text"> 6:00 p.m. until 9:00 p.m.</b>
        </p>
      </div>
    </div>
  );
};

export default Information;
