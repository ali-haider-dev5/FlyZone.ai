import React, { useMemo } from "react";
import EventsNavbar from "../../../components/EventsNavbar";
import Line from "../../../assets/images/line.png";
import Correct from "../../../assets/correct.svg";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import { useEvent } from "./EventContext";

const Rules = () => {
  const { event } = useEvent();
  const calcuttaList = useMemo(() => {
    if (!event || !Array.isArray(event.rules)) return [];

    const calcuttaRule = event.rules.find(
      (rule) => rule.label?.trim().toLowerCase() === "add calcutta"
    );

    if (!calcuttaRule || !calcuttaRule.value) return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(calcuttaRule.value, "text/html");

    const items = Array.from(doc.querySelectorAll("ol li, ul li"));
    return items.map((li) => li.textContent?.trim()).filter(Boolean);
  }, [event]);

  if (!event) return <div>Loading…</div>;
  console.log("event", event);

  return (
    <div className="rules-page">
      <section className="rules-section">
        <img className="rules-bg" src={EventInformationBg} alt={event.name} />
        <EventsNavbar />
        <div className="container mt-5 ">
          <h1 className="title">{event.name} Rules</h1>
          <div className="d-flex justify-content-center my-3">
            <img src={Line} alt="divider" className="responsive-line" />
          </div>

          <div className="rules-s-container">
            {event?.rules
              ?.filter(
                (rule) => rule.label?.trim().toLowerCase() === "description"
              )
              .map((rule, idx) => (
                <div key={idx} className="rule-description">
                  <div dangerouslySetInnerHTML={{ __html: rule.value }} />
                </div>
              ))}
          </div>
        </div>
        {calcuttaList.length > 0 && (
          <div className="container mt-5 ">
            <div className="rules-s-container">
              <h4>{event?.name}</h4>
              <h4>Calcutta</h4>

              <div className="  row">
                {calcuttaList.map((prize, idx) => (
                  <div key={idx} className="col-md-6 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle mt-2">
                        <img src={Correct} alt="" width={24} />
                      </div>
                      <span className="">{prize}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Rules;
