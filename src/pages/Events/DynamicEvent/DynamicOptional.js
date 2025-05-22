import { useEffect } from "react";
import EventsNavbar from "../../../components/EventsNavbar";
import Footer from "../../../components/Footer";
import Line from "../../../assets/images/line.png";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import { useEvent } from "./EventContext";
import { useLocation } from "react-router-dom";
import { useGetEventBySlugMutation } from "../../../features/user/api";

const OptionalComponent = () => {
  const location = useLocation();
  const parts = location.pathname.split("/");
  const slug = parts[2];
  const [fetchBySlug] = useGetEventBySlugMutation();
  const { event, setEvent } = useEvent();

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
    <div>
      <section className="rules-section app-min-height ">
        <img className="rules-bg" src={EventInformationBg} alt="fish" />
        <EventsNavbar basePath="/events" links="wahoo" />
        <div className="container mt-3 events-para">
          <h1 className="title mb-2">{event.name}</h1>
          <div className="d-flex justify-content-center mt-3">
            <img src={Line} alt="line" className="responsive-line" />
          </div>

          <div className="rules-s-container">
            <div className="rule-description">
              {(() => {
                if (
                  !event.optionalFields ||
                  !Array.isArray(event.optionalFields)
                ) {
                  return <p>No optional fields available.</p>;
                }

                const key = parts[3].replace(/-/g, " ").toLowerCase();
                const matchedSection = event.optionalFields.find(
                  (section) => section.title?.toLowerCase() === key
                );

                if (matchedSection && Array.isArray(matchedSection.fields)) {
                  return matchedSection.fields.map((field, index) => (
                    <div
                      key={index}
                      dangerouslySetInnerHTML={{ __html: field.value }}
                      className="mb-3"
                    />
                  ));
                }

                return <p>Section not found.</p>;
              })()}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default OptionalComponent;
