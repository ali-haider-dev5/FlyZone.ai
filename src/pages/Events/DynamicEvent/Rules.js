import EventsNavbar from "../../../components/EventsNavbar";
import Line from "../../../assets/images/line.png";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import { useEvent } from "./EventContext";

const Rules = () => {
  const { event } = useEvent();

  if (!event) return <div>Loading…</div>;

  return (
    <div className="rules-page">
      <section className="rules-section">
        <img className="rules-bg" src={EventInformationBg} alt={event.name} />
        <EventsNavbar />
        <div className="container mt-5 events-para">
          <h1 className="title">{event.name} Rules</h1>
          <div className="d-flex justify-content-center my-3">
            <img src={Line} alt="divider" className="responsive-line" />
          </div>

          <div className="rules-s-container">
            {event.rules.map((rule, idx) => (
              <div key={idx} className="rule-description">
                <div dangerouslySetInnerHTML={{ __html: rule.value }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {event.calcutta?.length > 0 && (
        <section className="prizes-section">
          <div className="container mt-5">
            <h2>Calcutta</h2>
            <ul className="list-unstyled d-flex flex-column gap-4">
              {event.calcutta.map((prize, idx) => (
                <li key={idx} className="d-flex align-items-start gap-2">
                  <div className="checkmark-circle mt-2">
                    <img src={Line} alt="" width={24} />
                  </div>
                  <span className="rule-span">{prize}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};

export default Rules;
