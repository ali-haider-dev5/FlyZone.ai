import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/images/logo.png";
import Menu from "../assets/images/menu.png";
import Close from "../assets/images/close.png";
import { useGetOneUserMutation } from "../features/user/api";
const EventsNavbar = ({ links }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const [GetUserProfile] = useGetOneUserMutation();
  const [userProfile, setUserProfile] = useState(null);
  const token = localStorage.getItem("authToken");
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchUser = async () => {
    try {
      const profileRes = await GetUserProfile({ token, id: user.id });
      if (profileRes?.data?.user) {
        setUserProfile(profileRes.data.user);

      }
    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    fetchUser()
  }, [])

  const isBurunuRegistered =
    userProfile?.registeredEventsAsCaptain?.some(
      (event) => event.eventSlug === "burunu-boma"
    ) ||
    userProfile?.registeredEventsAsTeamMember?.some(
      (event) => event.eventSlug === "burunu-boma"
    );


  const navLinks = {
    wahoo: [
      { path: "/tournaments/blue-marlin-cove-wahoo-open", label:t('information') },
      { path: "/tournaments/blue-marlin-cove-wahoo-open/rules", label: t('rules') },
      {
        path: "/tournaments/blue-marlin-cove-wahoo-open/resort-and-marina",
        label: t('ResortMarina'),
      }, {
        path: "/tournaments/blue-marlin-cove-wahoo-open/gallery",
        label: t('gallery'),
      },
    ],
    championship: [
      { path: "/tournaments/blue-marlin-cove-championship", label: t('information') },
      {
        path: "/tournaments/blue-marlin-cove-championship/resort-and-marina",
        label:  t('ResortMarina'),
      },
      { path: "/tournaments/blue-marlin-cove-championship/rules", label: t('rules') },

      { path: "/tournaments/blue-marlin-cove-championship/gallery", label: t('gallery')  },
    ],
    chubClayInvitational: [
      { path: "/tournaments/chub-cay-invitational-2025", label: t('information') },
      { path: "/tournaments/chub-cay-invitational-2025/rules", label: t('rules') },
      {
        path: "/tournaments/chub-cay-invitational-2025/gallery",
        label: t('gallery') ,
      },
      // { path: "/forums", label: "Forum" },
    ],
    chubClayOpen: [
      { path: "/tournaments/chub-cay-open-2025", label: t('information') },
      { path: "/tournaments/chub-cay-open-2025/rules", label:t('rules') },
      {
        path: "/tournaments/chub-cay-open-2025/gallery",
        label: t('gallery') ,
      },
      // { path: "/forums", label: "Forum" },
    ],
    chubClayClassic: [
      { path: "/tournaments/chub-cay-classic-2025", label: t('information') },
      { path: "/tournaments/chub-cay-classic-2025/rules", label: t('rules') },
      {
        path: "/tournaments/chub-cay-classic-2025/gallery",
        label: t('gallery') ,
      },
      // { path: "/forums", label: "Forum" },
    ],

    westEndMeatFishMania: [
      { path: `/tournaments/west-end-meatfish-mania`, label: t('information') },
      { path: "/tournaments/west-end-meatfish-mania/rules", label: t('rules') },
      {
        path: "/tournaments/west-end-meatfish-mania/optional",
        label: t('optional'),
      },
      {
        path: "/tournaments/west-end-meatfish-mania/gallery",
        label: t('gallery') ,
      },
      // { path: "/forums", label: "Forum" },
    ],
    burunuBoma: [
      { path: `/tournaments/burunu-boma`, label: t('information') },
      { path: "/tournaments/burunu-boma/rules", label: t('rules')},
      ...(isBurunuRegistered
        ? [{ path: `/tournaments/burunu-boma/details`, label: t('details') }]
        : []),
      // { path: "/forums", label: "Forum" },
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
                    className={`nav-anchor mx-2 ${location.pathname === link.path ? "active-link" : ""
                      }`}
                    to={link.path}
                  >
                    {link.label}
                  </Link>
                ))}
                {links !== "wahoo" && links !== "championship" && links !== "burunuBoma" && (
                  <a
                    className={`nav-btn ${location.pathname.includes("masnia")
                      ? "disabled-button"
                      : ""
                      }`}
                    href={
                      links === "westEndMeatFishMania"
                        ? location.pathname.includes("west-end")
                          ? "/west-end-meat-fish/register/3"
                          : "/west-end-meat-fish/register/3"
                        : "/register"
                    }
                  >
                    {t('register')}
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
