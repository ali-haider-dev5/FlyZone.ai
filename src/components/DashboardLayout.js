import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
// Icons
import { CiTrophy, CiViewTable } from "react-icons/ci";
import { GrScorecard } from "react-icons/gr";
import { FaWpforms } from "react-icons/fa6";
import { FaRegPlusSquare } from "react-icons/fa";
import { BiColumns } from "react-icons/bi";
import { GiFishingBoat } from "react-icons/gi";
import { PiArticle } from "react-icons/pi";
import { IoLogOutOutline } from "react-icons/io5";
import { MdOutlinePayment } from "react-icons/md";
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
      id: "leaderboard",
      to: "/admin-dashboard/leaderboard",
      label: "Leaderboard",
      icon: <CiViewTable />,
    },
    {
      id: "registration",
      to: "/admin-dashboard/registration",
      label: "Registration",
      icon: <FaRegPlusSquare />,
    },
    {
      id: "forum-uploads",
      to: "/admin-dashboard/forum-uploads",
      label: "Forums Uploads",
      icon: <FaWpforms />,
    },
    {
      id: "payment-details",
      to: "/admin-dashboard/payment-details",
      label: "Payment Details",
      icon: <MdOutlinePayment />,
    },
    {
      id: "applicants",
      to: "/admin-dashboard/applicants",
      label: "Applicants",
      icon: <BiColumns />,
    },
    {
      id: "tournaments",
      to: [
        "/admin-dashboard/tournaments",
        "/admin-dashboard/tournaments/tournaments-details",
        "/admin-dashboard/tournaments/tournaments-details/add-event",
      ],
      label: "Tournaments",
      icon: <CiTrophy />,
    },
    {
      id: "blogs",
      to: "/admin-dashboard/blogs",
      label: "Blogs",
      icon: <PiArticle />,
    },
    {
      id: "boats",
      to: "/admin-dashboard/boats",
      label: "Charter",
      icon: <GiFishingBoat />,
    },
    {
      id: "scoring",
      to: "/admin-dashboard/scoring",
      label: "Scoring",
      icon: <GrScorecard />,
    },
    {
      id: "logout",
      label: "Logout",
      icon: <IoLogOutOutline />,
      action: logoutHandler,
      isButton: true,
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
                {sidebarLinks.map((item) => (
                  <li key={item.id}>
                    {item.isButton ? (
                      <button
                        onClick={item.action}
                        className="btn w-100 logout-button"
                      >
                        {item.icon} {item.label}
                      </button>
                    ) : (
                      <Link
                        to={Array.isArray(item.to) ? item.to[0] : item.to}
                        className={isActive(item.to) ? "active-link" : ""}
                      >
                        {item.icon} {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </span>
          </div>
        </div>
        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
