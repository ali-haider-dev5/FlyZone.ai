import React from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
// Icons
import { CiTrophy, CiViewTable } from "react-icons/ci";
import { FaWpforms } from "react-icons/fa6";
import { FaRegPlusSquare } from "react-icons/fa";
import { BiColumns } from "react-icons/bi";
import { GiFishingBoat } from "react-icons/gi";
import { PiArticle } from "react-icons/pi";
// Assets & Styles
import Logo from "../assets/images/logo-light.png";
import "../assets/css/dashboard.css";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logoutHandler = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login");
  };

  const isActive = (path) =>
    Array.isArray(path)
      ? path.some((p) => location.pathname.includes(p))
      : location.pathname.includes(path);

  const sidebarLinks = [
    {
      to: "/admin-dashboard/leaderboard",
      label: "Leaderboard",
      icon: <CiViewTable />,
    },
    {
      to: "/admin-dashboard/registration",
      label: "Registration",
      icon: <FaRegPlusSquare />,
    },
    {
      to: "/admin-dashboard/forum-uploads",
      label: "Forums Uploads",
      icon: <FaWpforms />,
    },
    {
      to: "/admin-dashboard/applicants",
      label: "Applicants",
      icon: <BiColumns />,
    },
    {
      to: [
        "/admin-dashboard/tournaments",
        "/admin-dashboard/tournaments/tournaments-details",
        "/admin-dashboard/tournaments/tournaments-details/add-event",
      ],
      label: "Tournaments",
      icon: <CiTrophy />,
    },
    {
      to: "/admin-dashboard/blogs",
      label: "Blogs",
      icon: <PiArticle />,
    },
    {
      to: "/admin-dashboard/boats",
      label: "Charter",
      icon: <GiFishingBoat />,
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-container">
            <a href="/" className="logo-link">
              <img src={Logo} alt="Logo" className="logo" />
            </a>
            <span className="sidebar-content">
              <ul>
                {sidebarLinks.map(({ to, label, icon }, index) => (
                  <li key={index}>
                    <Link
                      to={Array.isArray(to) ? to[0] : to}
                      className={isActive(to) ? "active-link" : ""}
                    >
                      {icon} {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <hr />
              <button
                onClick={logoutHandler}
                className="btn w-100 logout-button"
              >
                Logout
              </button>
            </span>
          </div>
        </div>
        {/* Main content outlet */}
        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
