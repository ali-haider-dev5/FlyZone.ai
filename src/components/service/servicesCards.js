import React from "react";
import WhatNext from "../../components/NextEvents/StayHookedOnNextEvents";

const ServiceCard = ({
  services = [],
  topHeading = "",
  topSubheading = "",
  topHeadingg = "",
  topParagraph = "",
  sectionHeading = "",
  sectionParagraph = "",
}) => {
  return (
    <div className="service-page-section">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center mt-5">
          {/* Top Heading and Paragraph */}
          {topHeading && (
            <h2 className="fw-light">
              {topHeading} <span className="fw-bold">{topSubheading}</span> <br/> {topHeadingg}
            </h2>
          )}
          {topParagraph && (
            <p className="mt-4 va-text">{topParagraph}</p>
          )}
        </div>
      </div>

      <div className="container py-5 service-card-section">
        {/* Section Heading and Paragraph */}
        {sectionHeading && (
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary">{sectionHeading}</h2>
            {sectionParagraph && (
              <p className="mt-3" style={{ maxWidth: "800px", margin: "0 auto", color: "#555" }}>
                {sectionParagraph}
              </p>
            )}
          </div>
        )}

        {/* Service Cards */}
        <div className="row g-4 va-cards">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className={`service-card h-100 shadow-sm ${
                  index % 2 === 0 ? "text-white" : ""
                }`}
                style={{
                  background:
                    index % 2 === 0
                      ? "var(--stroke, linear-gradient(198deg, #01AFFD 3.35%, #0031CD 97.71%))"
                      : "transparent",
                }}
              >
                <div className="service-card-body d-flex flex-column justify-content-center align-items-center">
                  {/* Icon */}
                  {service.icon && (
                    <img
                      src={service.icon}
                      alt={service.title}
                      style={{ marginBottom: "20px", width: "60px", height: "60px", objectFit: "contain" }}
                    />
                  )}

                  {/* Title */}
                  <h5 className="service-card-title mt-3">{service.title}</h5>

                  {/* Description */}
                  <p className="service-card-text mt-3">{service.description}</p>

                 
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <WhatNext/>   
    </div>
  );
};

export default ServiceCard;
