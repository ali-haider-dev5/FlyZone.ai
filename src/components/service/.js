import React from "react";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";

import Chat from "../../assets/icons/chat-icon.svg";

const ServiceCard = () => {
  const services = [
    {
      title: "Administrative Support",
      icon: Support,
      description:
        "Daily administrative tasks can slow down momentum if not handled efficiently. Our VAs take care of scheduling, email coordination, and internal organization, helping your team stay on track without the distractions.",
    },
    {
      title: "Communication & Support",
      icon: Chat,
      description:
        "Responsive communication is critical when dealing with audiences, partners, or internal teams. Our VAs help manage conversations and ensure consistent, timely responses across all channels.",
    },
    {
      title: "Calendar And Event Schedule Management",
      icon: Calendar,
      description:
        "Staying organized around games, shows, appearances, and meetings is critical. Our VAs help maintain schedules, send reminders, and update timelines in real time.",
    },
    {
      title: "Internal Task Coordination",
      icon: Task,
      description:
        "Making sure internal tasks move forward on time is critical. Our VAs assist in assigning, following up, and organizing small team tasks to keep operations running smoothly.",
    },
    {
      title: "Lead Management",
      icon: Lead,
      description:
        "Flyzone VAs assist in lead tracking, outreach, and organizing sponsor touchpoints so that no business lead is left behind. We help prioritize leads and coordinate timely outreach efforts.",
    },
    {
      title: "Coordination With Relevant Teams",
      icon: Team,
      description:
        "Our VAs help stay consistent by supporting content scheduling, publishing, and maintaining timelines for social media & web updates and coordinating and assigning tasks to the relevant teams.",
    },
  ];

  return (
    <div className="service-page-section">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center  mt-5">
          <h2 className="fw-light">
            Providing Reliable{" "}
            <span className="fw-bold">Operational Support</span>
            <br />
            Through Expert Virtual Assistants
          </h2>
          <p className="mt-4 va-text" style={{}}>
            Running operations in sports and entertainment requires coordination
            and speed. Flyzone’s Virtual Assistants handle daily tasks, helping
            you stay organized and focused on delivering better experiences.
          </p>
        </div>
      </div>
      <div className="container py-5 service-card-section">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">
            What Our Virtual Assistants Offer
          </h2>
          <p
            className="mt-3"
            style={{ maxWidth: "800px", margin: "0 auto", color: "#555" }}
          >
            Flyzone’s VAs understand the needs of the sports and entertainment
            industry, handling the background work that keeps events,
            partnerships, and audience engagement running smoothly.
          </p>
        </div>

        <div className="row g-4 va-cards">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className={`service-card h-100 shadow-sm ${
                  index % 2 === 0 ? "text-white" : ""
                }`}
                style={{
                  background:
                    index % 2 === 0
                      ? "var(--stroke, linear-gradient(198deg, #01AFFD 3.35%, #0031CD 97.71%))"
                      : "transparent",
                }}
              >
                <div className="service-card-body d-flex flex-column justify-content-center align-items-center">
                  <img
                    src={service.icon}
                    alt={service.title}
                    style={{
                      marginBottom: "20px",
                    }}
                  />
                  <h5 className="service-card-title  mt-3">
                    {service.title}
                  </h5>
                  <p className="service-card-text mt-3">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
