import React from "react";
import { useTranslation } from "react-i18next";
import Phone from "../../assets/images/phone.png";
import IconMessage from "../../assets/icons/icon-message.svg";
import Map from "../../assets/images/map.png";
import Location from "../../assets/images/location.png";
import Bag from "../../assets/images/bag.png";
import Earth from "../../assets/images/earth.png";
import Earth01 from "../../assets/images/earth01.png";
import GetService from "../../components/GetService";
import { Helmet } from "react-helmet";
export default function ContactUs() {
  const { t } = useTranslation();

  // Contact details
  const contactDetails = [
    { imgSrc: Phone, text: "+1-800-561-2713" },
    {
      imgSrc: Location,
      text: t("address"),
    },
    { imgSrc: IconMessage, text: "info@cybergen.com" },
  ];

  // Experience details
  const experienceDetails = [
    { imgSrc: Bag, text: t("experience"), imgWidth: 70 },
    { imgSrc: Earth, text: t("continents"), imgWidth: 60 },
    { imgSrc: Earth01, text: t("Countries"), imgWidth: 60 },
  ];

  return (
    <>
      <Helmet>
        <title>AI & IT Solutions for Sports Events Management | FlyZone</title>
        <meta
          name="description"
          content="Reach out to FlyZone for tailored AI and IT solutions in sports and entertainment. Connect with our team to discuss your project needs and get expert support."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/contact-us" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div>
        {/* Our Contact Section */}
        <div className="container layout-space">
          <div className="text-center">
            <div className="main-h1">{t("letStart")}</div>
            <div className="w-10 d-flex justify-content-center">
              <p className="main-p w-75">{t("startDescription")}</p>
            </div>
            <div>
              <h1 className="main-h1 contact-h1">{t("connectWithUs")}</h1>

              {/* Contact Form */}
              <form className="form-container">
                <div className="row">
                  <div className="col-12 col-lg-6 col-md-6 text-start">
                    <label className="mb-2">{t("name")}</label>
                    <input type="text" className="form-control" />
                  </div>
                  <div className="col-12 col-lg-6 col-md-6 text-start">
                    <label className="mb-2">{t("email")}</label>
                    <input type="email" className="form-control" />
                  </div>
                  <div className="col-12 mt-4">
                    <input type="text" className="form-control text-check" />
                  </div>
                </div>
                <button className="contact-button">{t("sendRequest")}</button>
              </form>
            </div>

            {/* Contact Details */}
            <div className="row mb-5">
              {contactDetails.map((item, index) => (
                <div key={index} className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center gap-3 flex-column">
                    <img src={item.imgSrc} width="60" alt="Contact Icon" />
                    <p className="max-width-para">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Experience Details */}
            <div className="row">
              {experienceDetails.map((item, index) => (
                <div key={index} className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center gap-3 flex-column">
                    <img
                      src={item.imgSrc}
                      width={item.imgWidth}
                      alt={`Experience Icon ${item.text}`} // Improved alt text for accessibility
                    />
                    <p>{item.text}</p>{" "}
                    {/* Directly displaying text without 'dangerouslySetInnerHTML' */}
                  </div>
                </div>
              ))}
            </div>

            {/* Global Footprints */}
            <h1 id="footprint-h1">
              {t('Global')}&nbsp;<span>{t('footprints')}</span>
            </h1>
            <div>
              <img
                src={Map}
                className="map-image"
                width="1200"
                alt="World Map"
              />
            </div>
          </div>
          <GetService />
        </div>
      </div>
    </>
  );
}
