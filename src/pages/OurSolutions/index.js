import React from "react";
import Marketing from "../../assets/icons/marketing-icon.svg";
import { Link } from "react-router-dom";
import Auto from "../../assets/icons/auto-icon.svg";
import IT from "../../assets/icons/it-icon.svg";
import VA from "../../assets/icons/va-icon.svg";
import MarketingImg from "../../assets/images/marketing.svg";
import ITImg from "../../assets/images/IT.svg";
import VAImg from "../../assets/images/VA.svg";
import AutoImg from "../../assets/images/auto.svg";
import WhatNext from "../../components/NextEvents/StayHookedOnNextEvents";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
const ServiceCard = () => {
  const { t } = useTranslation();
  const services = [
    {
      title: t("serviceInfo.marketingTitle"),
      description: t("serviceInfo.marketingDescription"),
      icon: Marketing,
      image: MarketingImg,
      link: "/marketing",
    },

    {
      title: t("serviceInfo.automationTitle"),
      description: t("serviceInfo.automationDescription"),
      icon: Auto,
      image: AutoImg,
      link: "/automation",
    },
    {
      title: t("serviceInfo.itTitle"),
      description: t("serviceInfo.itDescription"),
      icon: IT,
      image: ITImg,
      link: "/managed-it",
    },
    {
      title: t("serviceInfo.vaTitle"),
      description: t("serviceInfo.vaDescription"),
      icon: VA,
      image: VAImg,
      link: "/virtual-assistant",
    },
  ];

  return (
    <>
        <Helmet>
                <title> Solutions | Flyzone</title>
                <meta
                  name="description"
                  content=" Register your team for upcoming events with FlyZone. View registered teams, manage entries, and stay updated on tournament schedules, formats, rules, and details."
                />
                <link rel="canonical" href="https://flyzone.ai/marketing" />
                <meta
                  name="keywords"
                  content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
                />
                <meta property="og:url" content="https://flyzone.ai/managed-it" />
                <meta property="og:type" content="website" />
              </Helmet>
    <div className="service-page-section">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center  mt-5">
          <h2 className="fw-light">
            {t("services.advancing")}
            <span className="fw-bold">{t("services.sportsEntertainment")}</span>
            <br />
            {t("services.intelligent")}
          </h2>
          <p className="mt-4 va-text" style={{}}>
            {t("services.serviceIntro")}
          </p>
                  
        </div>
      </div>
      <section className="services-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title"> {t("services.serviceInfo")}</h2>
            <p className="section-subtitle">{t("services.description")}</p>
                      
          </div>

          <div className="container">
            <div className="row">
              {services.map((service, index) => (
                <div
                  className="col-12 d-flex flex-column flex-md-row  gap-4 mb-5"
                  key={index}
                >
                  {/* IMAGE */}
                  <div
                    className={`col-md-4 ${
                      index % 2 !== 0 ? "order-md-2" : ""
                    }`}
                  >
                    <div className="service-image-wrapper">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="service-image "
                      />
                    </div>
                  </div>

                  {/* TEXT CONTENT */}
                  <div
                    className={`col-md-8 d-flex flex-column justify-content-center ${
                      index % 2 !== 0 ? "order-md-1" : ""
                    }`}
                  >
                    <div className="services-card">
                      <img
                        src={service.icon}
                        alt="icon"
                        className="service-icon mb-3"
                      />
                      <h5 className="service-title">{service.title}</h5>
                      <p className="service-description">
                        {service.description}
                      </p>
                      <Link to={service.link}>
                        <button className="btn btn-outline-primary learn-more-btnn mt-3">
                          {t("learnMore")}
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <WhatNext />
    </div>
    </>
  );
};

export default ServiceCard;
