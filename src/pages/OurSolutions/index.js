import React from "react";
import { useTranslation } from "react-i18next";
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
      title: t("serviceInfo.itTitle"),
      description: t("serviceInfo.itDescription"),
      icon: IT,
      image: ITImg,
      link: "/managed-it",
    },
    {
      title: t("serviceInfo.automationTitle"),
      description: t("serviceInfo.automationDescription"),
      icon: Auto,
      image: AutoImg,
      link: "/automation",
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
    <div className="service-page-section">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center  mt-5">
          <h2 className="fw-light">
            {t("services.advancing")}{" "}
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
                <div className="col-12 mb-5" key={index}>
                  <div className="row align-items-center flex-column flex-md-row">
                    {/* Image */}
                    <div
                      className={`col-md-4 mb-4 mb-md-0 ${
                        index % 2 !== 0 ? "order-md-2" : ""
                      }`}
                    >
                      <div className="service-image-wrapper text-center">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="img-fluid service-image"
                        />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div
                      className={`col-md-8 ${
                        index % 2 !== 0 ? "order-md-1" : ""
                      }`}
                    >
                      <div className="services-card text-center text-md-start">
                        <img
                          src={service.icon}
                          alt={`${service.title} icon`}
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <WhatNext />
    </div>
  );
};

export default ServiceCard;
