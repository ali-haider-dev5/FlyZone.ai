import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Logo from "../assets/images/logo.png";
import Avatar from "react-avatar";
import Menu from "../assets/images/menu.png";
import Close from "../assets/images/close.png";
import EventsModel from "./EventsModel";
import ProfileImg from "../assets/images/forum-img.png";
import NotifyImg from "../assets/images/notify.png";
import { getTokenFromLocalStorage } from "../utils/helpers";
import { useGetAllTournamentForAdminMutation } from "../features/tournaments/api";
import "../assets/css/navbar.css";
const MainNavbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [getTournamentAPI] = useGetAllTournamentForAdminMutation();
  const [showModal, setShowModal] = useState(false);
  const [showTournament, setShowTournament] = useState([]);
  const [event, setEvent] = useState("");
  const userData = useSelector((state) => state.user?.user);

  const [user, setUser] = useState(userData);
  const token = getTokenFromLocalStorage();
  const location = useLocation();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, [userData]);

  const handleOpenModal = (data) => {
    setEvent(data);
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
  };
  const logoutHandler = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  const fetchTournaments = async () => {
    try {
      const response = await getTournamentAPI();
      if (response?.data?.tournaments) {
        setShowTournament(response.data.tournaments);
      }
    } catch (err) {
      console.log("Something went wrong while fetching tournaments.");
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);
  const home = t("header.home");
  const solution = t("header.solution");
  const tournament = t("header.tournament");
  const leaderboard = t("header.leaderboard");
  const aboutUs = t("header.aboutUs");
  const contact = t("header.contact");
  const signin = t("header.signin");
  const registrations = t("header.registrations");
  const forums = t("header.forums");
  const blogs = t("header.blog");
  return (
    <div className="main-navbar p-0">
      <div className="container">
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

          {/* Navbar links, aligned to the right */}
          <div className="collapse navbar-collapse" id="navbarScroll">
            <div className="navbar-nav ms-auto my-2 my-lg-0 navbar-nav-scroll">
              <div className="nav-links">
                <Link
                  className={`nav-anchor ${
                    location.pathname === "/" && "active-link"
                  }`}
                  to="/"
                >
                  {home}
                </Link>

                {/* <li className="dropdown nav-anchor text-decoration-none position-relative">
  <span
    className={`nav-anchor dropdown-toggle ${location.pathname === "/our-solutions" ? "active-link" : ""}`}
    role="button"
    onClick={() => navigate("/our-solutions")}
    onMouseEnter={(e) => {
      const dropdown = e.currentTarget.nextElementSibling;
      if (dropdown) dropdown.classList.add("show");
    }}
    onMouseLeave={(e) => {
      const dropdown = e.currentTarget.nextElementSibling;
      if (dropdown) dropdown.classList.remove("show");
    }}
  >
    {solution}
  </span>

  <ul
    className="dropdown-menu"
    onMouseEnter={(e) => e.currentTarget.classList.add("show")}
    onMouseLeave={(e) => e.currentTarget.classList.remove("show")}
  >
    <li>
      <Link className="dropdown-item nav-anchor" to="/marketing">
        Marketing
      </Link>
    </li>
    <li>
      <Link className="dropdown-item nav-anchor" to="/managed-it">
        Managed IT
      </Link>
    </li>
    <li>
      <Link className="dropdown-item nav-anchor" to="/automation">
        Automation
      </Link>
    </li>
    <li>
      <Link className="dropdown-item nav-anchor" to="/virtual-assistant">
        Virtual Assistance
      </Link>
    </li>
  </ul>
</li> */}

                {/* Dropdown */}
                <ul className="header-ul">
                <li className="dropdown nav-anchor">
                  <span
                    className="nav-anchor dropdown-toggle"
                    id="navbarDropdown"
                    data-bs-toggle="dropdown"
                  >
                    {tournament}
                  </span>
                  {/* <ul className="dropdown-menu " aria-labelledby="navbarDropdown">
                    <li>
                      <span
                        className="nav-anchor dropdown-item"
                        onClick={() => handleOpenModal("Wahoo")}
                      >
                        Wahoo
                      </span>
                    </li>
                    <li>
                      <span
                        className="nav-anchor dropdown-item"
                        onClick={() => handleOpenModal("Chub")}
                      >
                        Chub Cay
                      </span>
                    </li>
                    <li>
                      <span
                        className="nav-anchor dropdown-item"
                        onClick={() => handleOpenModal("West")}
                      >
                        West End Meat
                      </span>
                    </li>
                    <li>
                      <span
                        className="nav-anchor dropdown-item"
                        onClick={() => handleOpenModal("Burunu")}
                      >
                        Burunu Boma
                      </span>
                    </li>
                  </ul> */}

                  <ul
                    className="dropdown-menu"
                    aria-labelledby="navbarDropdown"
                  >
                    {showTournament.map((tournament, index) => (
                      <li key={index}>
                        <span
                          className="nav-anchor dropdown-item"
                          onClick={() => handleOpenModal(tournament)}
                        >
                          {tournament.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
                </ul>

                <Link
                  className={`nav-anchor ${
                    location.pathname === "/forums" && "active-link"
                  }`}
                  to="/forums"
                >
                  {forums}
                </Link>

                <Link
                  className={`nav-anchor ${
                    location.pathname === "/leaderboard" && "active-link"
                  }`}
                  to="/leaderboard"
                >
                  {leaderboard}
                </Link>
                <Link
                  className={`nav-anchor ${
                    location.pathname === "/registrations" && "active-link"
                  }`}
                  to="/registrations"
                >
                  {registrations}
                </Link>
                 <Link
                  className={`nav-anchor ${
                    location.pathname === "/blogs" && "active-link"
                  }`}
                  to="/blogs"
                >
                  {blogs}
                </Link>
                <Link
                  className={`nav-anchor ${
                    location.pathname === "/about-us" && "active-link"
                  }`}
                  to="/about-us"
                >
                  {aboutUs}
                </Link>
                <Link
                  className={`nav-anchor ${
                    location.pathname === "/our-solutions" && "active-link"
                  }`}
                  to="/our-solutions"
                >
                  {solution}
                </Link>

                <Link
                  className={`nav-anchor ${
                    location.pathname === "/contact-us" && "active-link"
                  }`}
                  to="/contact-us"
                >
                  {contact}
                </Link>

                {token?.isValid === true ? (
                  <>
                    {/* <button className="nav-btn">
                      <Link
                        className={`nav-anchor  text-white ${location.pathname === "/logout" && "active-link"
                          }`}
                        to="/"
                        onClick={logoutHandler}
                      >
                        Logout
                      </Link>
                    </button> */}
                    <div className="d-flex gap-2 flex-column flex-lg-row ">
                      {/* <li class="dropdown align-self-center">
                        <a
                          class="nav-anchor "
                          href="#"
                          id="navbarDropdown"
                          data-bs-toggle="dropdown"
                        >
                          <img src={NotifyImg} alt="profile" width={40} />
                        </a>
                        <ul
                          class="dropdown-menu dropdown-menu-end"
                          aria-labelledby="navbarDropdown"
                        >
                          <li>
                            <a className="nav-anchor dropdown-item" href="#">
                              <div className="d-flex align-items-center justify-content-between gap-4">
                                <div className="d-flex align-items-center justify-content-between gap-2">
                                  <img
                                    src={ProfileImg}
                                    alt="profile"
                                    width={40}
                                  />
                                  <div className="mt-3">
                                    <p className="mb-0 navbar-para">
                                      7 Things to Do be
                                    </p>
                                    <p style={{ fontWeight: "lighter" }}>
                                      Lorem Ipsum is siimply dummy
                                    </p>
                                  </div>
                                </div>
                                <p
                                  className="mb-0 "
                                  style={{ fontWeight: "lighter" }}
                                >
                                  45 min Ago
                                </p>
                              </div>
                            </a>
                          </li>
                          <li>
                            <a className="nav-anchor dropdown-item" href="#">
                              <div className="d-flex align-items-center justify-content-between gap-4">
                                <div className="d-flex align-items-center justify-content-between gap-2">
                                  <img
                                    src={ProfileImg}
                                    alt="profile"
                                    width={40}
                                  />
                                  <div className="mt-3">
                                    <p className="mb-0 navbar-para">
                                      7 Things to Do be
                                    </p>
                                    <p style={{ fontWeight: "lighter" }}>
                                      Lorem Ipsum is siimply dummy
                                    </p>
                                  </div>
                                </div>
                                <p
                                  className="mb-0 "
                                  style={{ fontWeight: "lighter" }}
                                >
                                  45 min Ago
                                </p>
                              </div>
                            </a>
                          </li>
                          <li>
                            <a className="nav-anchor dropdown-item" href="#">
                              <div className="d-flex align-items-center justify-content-between gap-4">
                                <div className="d-flex align-items-center justify-content-between gap-2">
                                  <UserAvatar name={user?.name} size={50} />
                                  <div className="mt-3">
                                    <p className="mb-0 navbar-para">
                                      7 Things to Do be
                                    </p>
                                    <p style={{ fontWeight: "lighter" }}>
                                      Lorem Ipsum is siimply dummy
                                    </p>
                                  </div>
                                </div>
                                <p
                                  className="mb-0 "
                                  style={{ fontWeight: "lighter" }}
                                >
                                  45 min Ago
                                </p>
                              </div>
                            </a>
                          </li>
                        </ul>
                      </li> */}
                      <ul className="header-ul">
                      <li className="dropdown">
                        <a
                          className="nav-anchor "
                          href="#"
                          id="navbarDropdown"
                          data-bs-toggle="dropdown"
                        >
                          {/* <UserAvatar name={user?.name} size={42} /> */}
                          <Avatar
                            src={user?.imageUrl}
                            size="30"
                            name={user?.firstName}
                            round={true}
                          />
                        </a>
                        <ul
                          className="dropdown-menu dropdown-menu-end"
                          aria-labelledby="navbarDropdown"
                        >
                          <li>
                            <a
                              className="nav-anchor dropdown-item"
                              href="/profile/detail"
                            >
                              <div className="d-flex align-items-center justify-content-between p-0 m-0 ">
                                <p className="mb-0">
                                  {t("my")} {t("profile")}{" "}
                                </p>
                                <Avatar
                                  src={user?.imageUrl}
                                  size="20"
                                  name={user?.firstName}
                                  round={true}
                                />
                              </div>
                            </a>
                          </li>
                          {/* <li>
                            <a
                              className="nav-anchor dropdown-item pt-2"
                              href="/profile/update"
                            >
                              {t("edit")} {t("profile")}
                            </a>
                          </li> */}
                          <li>
                            <a
                              className="nav-anchor dropdown-item pt-2"
                              href="/"
                              onClick={logoutHandler}
                            >
                              {t("logout")}
                            </a>
                          </li>
                        </ul>
                      </li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      className={`nav-anchor  text-white ${
                        location.pathname === "/sign-in" && "active-link"
                      }`}
                      to="/login"
                    >
                      <button className="nav-btn">{signin}</button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>

      {showModal && (
        <EventsModel
          event={event}
          show={showModal}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default MainNavbar;
