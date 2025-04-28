import React from "react";
import "../assets/css/dashboard.css";
import Logo from "../assets/images/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => path.includes(location.pathname);

  return (
    <div className="dashboard-page">
      <div className="dashboard">
        <div className="sidebar">
          <div className="sidebar-container">
            <a href="/" className="logo-link">
              <img src={Logo} alt="Logo" className="logo" />
            </a>
            <ul>
              <li>
                <Link
                  to="/admin-dashboard/leaderboard"
                  className={
                    isActive("/admin-dashboard/leaderboard")
                      ? "active-link"
                      : ""
                  }
                >
                  Leaderboard
                </Link>
              </li>
              <hr />
              <li>
                <Link
                  to="/admin-dashboard/registration"
                  className={
                    isActive(
                      "/admin-dashboard/registration"
                    )
                      ? "active-link"
                      : ""
                  }
                >
                 Registration
                </Link>
              </li>
              <li>
                <Link
                  to="/admin-dashboard/forum-uploads"
                  className={
                    isActive("/admin-dashboard/forum-uploads")
                      ? "active-link"
                      : ""
                  }
                >
                  Forums Uploads
                </Link>
              </li>
           
              {/* <li>
                <Link
                  to="/admin-dashboard/events"
                  className={
                    isActive("/admin-dashboard/events")
                      ? "active-link"
                      : ""
                  }
                >
                  Events Uploads
                </Link>
              </li> */}
          
             
              <li>
                <Link
                  to="/admin-dashboard/applicants"
                  className={
                    isActive(
                      "/admin-dashboard/applicants"
                    )
                      ? "active-link"
                      : ""
                  }
                >
                 Applicants
                </Link>
              </li>
              <li>
                <Link
                  to="/admin-dashboard/tournaments"
                  className={
                    isActive(["/admin-dashboard/tournaments", "/admin-dashboard/tournaments/tournaments-details"])
                      ? "active-link"
                      : ""
                  }
                >
                  Tournaments
                </Link>
              </li>
            </ul>
                <button
                  onClick={logoutHandler}
                  className="btn"
                  style={{ backgroundColor: "#007BFF", color: "white" }}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
