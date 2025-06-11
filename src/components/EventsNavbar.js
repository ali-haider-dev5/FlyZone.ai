import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../assets/images/logo.png";
import { useEvent } from "../pages/Events/DynamicEvent/EventContext";

const EventsNavbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { slug } = useParams();
  const { event } = useEvent();

  const base = `/tournaments/${slug}`;

  const registerLink = (() => {
    if (!event || !slug) return null;

    const westEndSlug = "west-end-meatfish-mania";

    if (slug === westEndSlug) {
      return `/west-end-meat-fish/register/${event.id}`;
    }

    return `/register/${event.id}`;
  })();

  const tabs = [
    { path: `${base}`, label: t("information") },
    { path: `${base}/rules`, label: t("rules") },
    { path: `${base}/gallery`, label: t("gallery") },
  ];

  const standardFields = new Set([
    "name",
    "id",
    "description",
    "startDate",
    "endDate",
    "slug",
    "parentTournament",
    "createdAt",
    "updatedAt",
    "__v",
    "imageURL",
    "tournamentImageURL",
    "awardsCeremony",
    "dinnerCeremony",
    "eventDays",
    "scheduleOfEvents",
    "rules",
    "optionalFields",
  ]);

  const customTabs = Object.keys(event || {})
    .filter((key) => !standardFields.has(key))
    .map((key) => ({
      path: `${base}/${key.toLowerCase()}`,
         label: t(key
      .replace(/([a-z])([A-Z])/g, '$1 $2') // Adds space between camel case
      .replace(/^./, (char) => char.toUpperCase()) // Capitalizes the first letter
    ),
    }));

  if (event?.optionalFields?.length > 0) {
    event.optionalFields.forEach((section) => {
      if (section.title?.trim()) {
        customTabs.push({
          path: `${base}/${section.title.toLowerCase().replace(/\s+/g, "-")}`,
          label: t(section.title),
        });
      }
    });
  }

  return (
    <div className="container events-navbar ">
      <div className="nav">
        <nav className="navbar navbar-expand-lg">
          <Link className="nav-anchor" to="/">
            <img src={Logo} alt="logo" width="190" />
          </Link>

          <div className="collapse navbar-collapse">
            <div className="nav-links ms-auto">
              {[...tabs, ...customTabs].map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    className={`nav-anchor mx-2 ${
                      isActive ? "active-link" : ""
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
              {/* {registerLink && (
                <a
                  className={`nav-btn  ? "disabled-button" : ""
                `}
                  href={registerLink}
                  // onClick={(e) => {
                  //   if (isRegistrationClosed) e.preventDefault();
                  // }}
                >
                  {t("register")}
                </a>
              )} */}
              {registerLink && (
                <Link to={registerLink} state={{ event }} className="nav-btn">
                  {t("register")}
                </Link>
              )}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default EventsNavbar;
