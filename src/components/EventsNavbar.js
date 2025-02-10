import React from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/images/logo.png";
import Menu from "../assets/images/menu.png";
import Close from "../assets/images/close.png";

const EventsNavbar = ({ basePath, links }) => {
  const location = useLocation();

  const navLinks = {
    wahoo: [
      { path: "/wahoo", label: "Information" },
      { path: "/wahoo-open", label: "Wahoo Open" },
      { path: "/championship", label: "Championship" },
      { path: "/rules", label: "Rules" },
      { path: "/resort-and-marina", label: "Resort & Marina" },
      { path: "/gallery", label: "Gallery" },
    ],
    chub: [
      { path: "/chub", label: "Information" },
      { path: "/chub-clay-classic", label: "Chub Clay Classic" },
      { path: "/chub-clay-open", label: "Chub Clay Open" },
      { path: "/chub-clay-invitational", label: "Chub Clay Invitational" },
      { path: "/chub/rules", label: "Rules" },
    ],
    west: [
      { path: "/west", label: "Information" },
      { path: "/west-end-meatfish-mania", label: "West End Meatfish Mania" },
      { path: "/west-end-meatfish-madness", label: "West End Meatfish Madness" },
      { path: "/west/rules", label: "Rules" },
    ],
  };

  const selectedLinks = navLinks[links] || [];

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
                    className={`nav-anchor mx-2 ${location.pathname === `${basePath}${link.path}` ? "active-link" : ""
                      }`}
                    to={`${basePath}${link.path}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  className="nav-btn"
                  href="https://register.flyzone.ai/b/00gaI5b1V77Ja2IaEE"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register
                </a>
              </div>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default EventsNavbar;
