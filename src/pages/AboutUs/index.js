import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import GetService from "../../components/GetService";
import MiniNavbar from "../../components/MiniNavbar";
import VideoPlayer from "../../components/VideoPlayer";
import About_Us_Image from "../../assets/images/about-us.png";
import { motion } from "framer-motion";
import { Typewriter } from "../../utils/motion";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";
import HomeMain from "../../assets/images/HomeMain.png";
import GetStartedButtonArrowImage from "../../assets/images/get-started-btn-arrow.png";
import { useNavigate } from "react-router-dom";

// Images
import AboutCircle from "../../assets/images/AboutCircle.png";
import AboutMain from "../../assets/images/AboutMain.png";
import Mike from "../../assets/images/mike.png";
import Linkedin from "../../assets/images/linkedin.png";
import Fly from "../../assets/images/fly.png";
import Bulb from "../../assets/images/bulb.png";
import Shakehand from "../../assets/images/shakehand.png";
import Security from "../../assets/images/security.png";
import Agreement from "../../assets/images/agreement.png";
import Game from "../../assets/images/game.png";
import Choose from "../../assets/images/choose.png";
import { Helmet } from "react-helmet";
export default function AboutUs() {
  const navigate = useNavigate();

  const [isInViewAboutUs, setIsInViewAboutUs] = useState(false);
  const [isInViewAboutStackHolders, setIsInViewAboutStackHolders] =
    useState(false);
  const [isInViewKeyDifferences, setIsInViewKeyDifferences] = useState(false);
  const [isInViewWhyChooseUsView, setIsInViewWhyChooseUsView] = useState(false);

  const handleScroll = () => {
    // About Us Section
    const aboutUsElement = document.getElementById("about-us-section");
    const aboutUsPosition = aboutUsElement.getBoundingClientRect();
    if (aboutUsPosition.top >= 200) {
      setIsInViewAboutUs(true);
    }

    // Stack Holder About Section
    const aboutStckHoldersElement = document.getElementById(
      "about-us-inro-section"
    );
    const aboutStckHoldersPosition =
      aboutStckHoldersElement.getBoundingClientRect();
    if (aboutStckHoldersPosition.top <= 600) {
      setIsInViewAboutStackHolders(true);
    }

    // Our Differentiations Section
    const ourdifferentiationsElement = document.getElementById(
      "our-differentiations-section"
    );
    const ourdifferentiationsPostition =
      ourdifferentiationsElement.getBoundingClientRect();
    if (ourdifferentiationsPostition.top <= 600) {
      setIsInViewKeyDifferences(true);
    }

    // Why Choose flyzone
    const whyChooseUsSectionElement = document.getElementById(
      "why-choose-us-section"
    );
    const whyChooseUsSectionPosition =
      whyChooseUsSectionElement.getBoundingClientRect();
    if (whyChooseUsSectionPosition.top <= 600) {
      setIsInViewWhyChooseUsView(true);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const { t } = useTranslation();
  const line1 = t("detail.line1");
  const line2 = t("detail.line2");
  return (
    <>
      <Helmet>
        <title>
          {" "}
          IT & AI Solutions for Sports & Entertainment Industry | FlyZone
        </title>
        <meta
          name="description"
          content="FlyZone powers sports and businesses with tailored IT, AI, and data solutions—enhancing operations, engagement, security, and long-term competitive growth."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/about-us" />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* <div className="main-hero-section layout-space ">
        <div className="container ">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="hero-details-box">
                <h1 className="title">
                  <Typewriter text={t("welcome")} className="mb-0" />
                </h1>
                <h2 className="sub-title">
                  {line1}
                  <br></br> {line2}
                </h2>
                <p className="des">{t("description")}</p>
                <button className="btn" onClick={() => navigate("/contact-us")}>
                  <span className="me-3"> {t("getStarted")}</span>
                  <img src={GetStartedButtonArrowImage} alt="" />
                </button>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="img-box">
                <motion.img
                  src={HomeMain}
                  className="main-img"
                  alt="Fish"
                  initial={{ x: "400%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 5,
                    delay: 1,
                  }}
                />
                <motion.img
                  src={Start1}
                  alt="Get Started Buttone Arrow"
                  className="start-1"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start1}
                  alt="Get Started Buttone Arrow"
                  className="start-2"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start2}
                  alt="Get Started Buttone Arrow"
                  className="start-3"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="about-us-section">
        {/* Our About */}
        <div className="container  layout-space">
          <div className="text-center">
            <h1 className="main-h1 pt-3">{t("aboutUs.title")}</h1>
            <div className="w-10 d-flex justify-content-center">
              <p className="main-p w-50">{t("aboutUs.description")}</p>
            </div>
            <VideoPlayer />
          </div>
          {/* About Section */}
          <div
            className="container about-us-section d-flex justify-content-center align-items-center mt-5 mb-5 gap-5 flex-column flex-lg-row"
            id="about-us-section"
          >
            <div className="about-details-box d-flex flex-column justify-content-center">
              <h1 className="title">
                <Typewriter text={t('aboutOurCompany')} />
              </h1>
              <p className="des">{t("aboutUs.aboutCompanyText")}</p>
              <div className="d-flex flex-column gap-3 my-2 about-list">
                <div className="d-flex gap-2 ">
                  <img src={AboutCircle} alt="" width="35px" />
                  <span className="align-self-center">
                    {t("operationalOptimization")}
                  </span>
                </div>
                <div className="d-flex gap-2">
                  <img src={AboutCircle} alt="" width="35px" />

                  <span className=" align-self-center">
                    {t("customFitStrategies")}
                  </span>
                </div>
                <div className="d-flex gap-2">
                  <img src={AboutCircle} alt="" width="35px" />
                  <span className=" align-self-center">
                    {" "}
                    {t("techExpertise")}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <motion.img
                src={AboutMain}
                alt="Fish"
                className="about-details-img"
                initial={{ x: "400%" }}
                animate={{
                  x: isInViewAboutUs ? "0%" : "400%",
                }}
                transition={{
                  type: "spring",
                  stiffness: 50,
                  damping: 20,
                  duration: 5,
                }}
              />
            </div>
          </div>
          <div className="about-us-inro-section" id="about-us-inro-section">
            <div className="container">
              <h1 className="main-title">{t("aboutUsHeading")}</h1>
              <div className="row">
                <motion.div
                  initial={{ x: "-200%" }}
                  animate={{
                    x: isInViewAboutStackHolders ? "0%" : "-200%",
                  }}
                  className="col-sm-12 mb-5"
                  transition={{
                    duration: 2,
                    ease: "easeInOut",
                  }}
                >
                  <div className="team-container">
                    <div className="team-detail-container">
                      <div className="d-flex flex-row justify-content-start align-items-center mb-2">
                        <h2 className="title">Robert "Fly" Navarro</h2>
                        <a
                          href="https://www.linkedin.com/in/flynavarro/"
                          target="_blank"
                          className="me-5"
                          rel="noreferrer"
                        >
                          <img
                            src={Linkedin}
                            className="linkedin-icon"
                            alt="LinkedIn Logo"
                          />
                        </a>
                      </div>
                      <p>{t("aboutUs.experienceText")}</p>
                      <p>{t("aboutUs.focusText")}</p>
                      <p>{t("aboutUs.partnershipText")}</p>
                    </div>
                    <div className="team-img-container">
                      <img src={Fly} alt="mike" className="about-fly-img" />
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ x: "200%" }}
                  animate={{
                    x: isInViewAboutStackHolders ? "0%" : "200%",
                  }}
                  className="col-sm-12"
                  transition={{
                    duration: 2,
                    ease: "easeInOut",
                    delay: 2,
                  }}
                >
                  <div className="team-container">
                    <div className="team-img-container">
                      <img src={Mike} alt="mike" className="about-fly-img" />
                    </div>
                    <div className="team-detail-container">
                      <div className="d-flex flex-row justify-content-start align-items-center mb-2">
                        <h2 className="title">Mike Callahan</h2>
                        <a
                          href="https://www.linkedin.com/in/mikecallahanjr/"
                          target="_blank"
                          className="me-5"
                          rel="noreferrer"
                        >
                          <img
                            src={Linkedin}
                            className="linkedin-icon"
                            alt="LinkedIn Logo"
                          />
                        </a>
                      </div>
                      <p>{t("mikeCallahan.experienceText")}</p>
                      <p>{t("mikeCallahan.challengeText")}</p>
                      <p>{t("mikeCallahan.partnershipText")}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="difference-section" id="our-differentiations-section">
            <h1 className="difference-title">{t("sectionTitle")}</h1>
            <p className="difference-des">{t("sectionDescription")}</p>
            <div className="row mt-4">
              <div className="col-lg-7 col-md-12 order-lg-1 order-2 mt-lg-0 mt-3">
                <div className="detail-container d-flex flex-column ">
                  <motion.div
                    initial={{ x: "-400%" }}
                    animate={{
                      x: isInViewKeyDifferences ? "0%" : "-400%",
                    }}
                    className="detail-row d-flex flex-column flex-lg-row align-items-lg-start align-items-center text-lg-start text-center"
                    transition={{
                      duration: 1,
                      ease: "easeInOut",
                      delay: 0,
                    }}
                  >
                    <div className="detail-img">
                      <img src={Bulb} alt="" width={80} />
                    </div>
                    <div className="detail-content">
                      <h6> {t("solutionTitle")}</h6>
                      <p>{t("solutionDescription")}</p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ x: "-400%" }}
                    animate={{
                      x: isInViewKeyDifferences ? "0%" : "-400%",
                    }}
                    className="detail-row d-flex flex-column flex-lg-row align-items-lg-start align-items-center text-lg-start text-center"
                    transition={{
                      duration: 1,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  >
                    <div className="detail-img">
                      <img src={Security} alt="" width={80} />
                    </div>
                    <div className="detail-content">
                      <h6> {t("partnershipTitle")}</h6>
                      <p>{t("partnershipDescription")}</p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ x: "-400%" }}
                    animate={{
                      x: isInViewKeyDifferences ? "0%" : "-400%",
                    }}
                    className="detail-row d-flex flex-column flex-lg-row align-items-lg-start align-items-center text-lg-start text-center"
                    transition={{
                      duration: 1,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  >
                    <div className="detail-img">
                      <img src={Shakehand} alt="" width={80} />
                    </div>
                    <div className="detail-content">
                      <h6> {t("securityTitle")}</h6>
                      <p>{t("securityDescription")}</p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ x: "-400%" }}
                    animate={{
                      x: isInViewKeyDifferences ? "0%" : "-400%",
                    }}
                    className="detail-row d-flex flex-column flex-lg-row align-items-lg-start align-items-center text-lg-start text-center"
                    transition={{
                      duration: 1,
                      ease: "easeInOut",
                      delay: 1.5,
                    }}
                  >
                    <div className="detail-img">
                      <img src={Agreement} alt="" width={80} />
                    </div>
                    <div className="detail-content">
                      <h6> {t("supportTitle")}</h6>
                      <p>{t("supportDescription")}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
              <div className="col-lg-5 col-md-12 order-lg-1 order-1 align-self-center">
                <img src={Game} alt="fish" className="detail-images-2 " />
              </div>
            </div>
          </div>
          <div className="why-choose-us-section" id="why-choose-us-section">
            <div className="container my-5 d-flex flex-column-reverse flex-lg-row gap-5 align-items-center ">
              <motion.img
                src={Choose}
                alt="Fish"
                className="about-images "
                initial={{ x: "-400%" }}
                animate={{
                  x: isInViewWhyChooseUsView ? "0%" : "-400%",
                }}
                transition={{
                  type: "spring",
                  stiffness: 50,
                  damping: 20,
                  duration: 5,
                }}
              />
              <div className="details-box d-flex flex-column justify-content-center">
                <h1 className="details-title">
                  <Typewriter text={t("whyChooseTitle")} />
                </h1>
                <p className="details-des">{t("whyChooseDescription")}</p>
              </div>
            </div>
          </div>
          <div className=" container d-flex  flex-column flex-lg-row gap-lg-5 gap-2 mt-5 mb-5">
            <div className="main-left ">
              <h1 className="about-h1">
                {t("ourAimTitle")}&&nbsp;
                <span className="about-span">{t("philosophyTitle")}</span>
              </h1>

              <p className="main-p">{t("philosophyDescription")}</p>
              <ul className="fw-bold">
                <li> {t("collaborationTitle")}</li>
                <li className="mt-3 ">{t("commitmentTitle")}</li>
                <li className="mt-3 "> {t("partnershipTitleTeam")}</li>
              </ul>
            </div>
            <div className="d-flex justify-content-center">
              <img
                src={About_Us_Image}
                alt="about us"
                className="about-images-1 "
              />
            </div>
          </div>
          <GetService />
        </div>
      </div>
    </>
  );
}