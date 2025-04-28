import React from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/images/logo.png";
import Menu from "../assets/images/menu.png";
import Close from "../assets/images/close.png";

const EventsNavbar = ({ links }) => {
  const location = useLocation();

  const navLinks = {
    wahoo: [
      { path: "/tournaments/wahoo-open", label: "Information" },
      ,
      { path: "/tournaments/wahoo-open/rules", label: "Rules" },
      {
        path: "/tournaments/wahoo-open/resort-and-marina",
        label: "Resort & Marina",
      },
      {
        path: "/tournaments/wahoo-open/gallery",
        label: "Gallery",
      },

    ],
    championship: [
      { path: "/tournaments/championship", label: "Information" },
      {
        path: "/tournaments/championship/resort-and-marina",
        label: "Resort & Marina",
      },
      { path: "/tournaments/championship/rules", label: "Rules" },

      { path: "/tournaments/championship/gallery", label: "Gallery" },
    ],
    chub: [
      { path: "/tournaments/chub-clay", label: "Information" },
      { path: "/tournaments/chub-clay-classic", label: "Chub Clay Classic" },
      { path: "/tournaments/chub-clay-open", label: "Chub Clay Open" },
      {
        path: "/tournaments/chub-clay-invitational",
        label: "Chub Clay Invitational",
      },
      { path: "/tournaments/chub-clay/rules", label: "Rules" },
    ],
    chubClayInvitational: [
      { path: "/tournaments/chub-clay-invitational", label: "Information" },
      ,
      { path: "/tournaments/chub-clay-invitational/rules", label: "Rules" },
      {
        path: "/tournaments/chub-clay-invitational/gallery",
        label: "Gallery",
      },
    ],
    chubClayOpen: [
      { path: "/tournaments/chub-clay-open", label: "Information" },
      { path: "/tournaments/chub-clay-open/rules", label: "Rules" },
      {
        path: "/tournaments/chub-clay-open/gallery",
        label: "Gallery",
      },
    ],
    chubClayClassic: [
      { path: "/tournaments/chub-clay-classic", label: "Information" },
      { path: "/tournaments/chub-clay-classic/rules", label: "Rules" },
      {
        path: "/tournaments/chub-clay-classic/gallery",
        label: "Gallery",
      },
    ],
    westEndMeatFishMadness: [
      { path: "/tournaments/west-end-meatfish-madness", label: "Information" },
      { path: "/tournaments/west-end-meatfish-madness/rules", label: "Rules" },
      {
        path: "/tournaments/west-end-meatfish-madness/gallery",
        label: "Gallery",
      },
    ],
    westEndMeatFishMania: [
      { path: "/tournaments/west-end-meatfish-mania", label: "Information" },
      { path: "/tournaments/west-end-meatfish-mania/rules", label: "Rules" },
      {
        path: "/tournaments/west-end-meatfish-mania/gallery",
        label: "Gallery",
      },
    ],
  };

  const selectedLinks = navLinks[links] || [];
  console.log(selectedLinks);
  console.log(links);
  return (
    <div className="container events-navbar">
      <div className="nav">
        <nav className="navbar navbar-expand-lg">
          <Link className="nav-anchor" to="/">
            <img src={Logo} alt="flyzone" width="190" />
          </Link>
          <button
            className="navbar-toggler custom-toggler collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarScroll"
            aria-controls="navbarScroll"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <div className="custom-toggler-icon">
              <span className="menu-icon">
                <img src={Menu} alt="Menu" width="50" />
              </span>
              <span className="close-icon">
                <img src={Close} alt="Close" width="30" />
              </span>
            </div>
          </button>
          {/* Navbar links */}
          <div className="collapse navbar-collapse" id="navbarScroll">
            <ul className="navbar-nav ms-auto my-2 my-lg-0 navbar-nav-scroll">
              <div className="nav-links">
                {selectedLinks.map((link) => (
                  <Link
                    key={link.path}
                    className={`nav-anchor mx-2 ${location.pathname === link.path ? "active-link" : ""
                      }`}
                    to={link.path}
                  >
                    {link.label}
                  </Link>
                ))}
                {links !== "wahoo" && links !== "championship" && (
                  <a
                    className={`nav-btn ${location.pathname.includes("masnia") ? "disabled-button" : ""}`}
                    href={
                      links === "westEndMeatFishMania"
                        ? "/west-end-meat/register/3"
                        : links === "westEndMeatFishMadness"
                          ? "/west-end-meat/register/2"
                          : location.pathname.includes("west-end")
                            ? "/west-end-meat/register?event_id=defaultWestEnd"
                            : "/register?event_id=default"
                    }
                  >
                    Register
                  </a>

                )}
              </div>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default EventsNavbar;
