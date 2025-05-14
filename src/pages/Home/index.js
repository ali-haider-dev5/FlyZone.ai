import { useNavigate } from "react-router-dom";
import { Typewriter } from "../../utils/motion";
import { useTranslation } from "react-i18next";

import { motion } from "framer-motion";

import LeaderBoard from "../LeaderBoard/index";
import "../../assets/css/LeaderBoard.css";
import StayHookedOnNextEvents from "../../components/NextEvents/StayHookedOnNextEvents";
import OurPodcast from "../../components/OurPodcast";
import FlyzoneMemories from "../../components/FlyzoneMemories";
import { Helmet } from "react-helmet";

import HomeMain from "../../assets/images/HomeMain.png";
import GetStartedButtonArrowImage from "../../assets/images/get-started-btn-arrow.png";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const line1 = t("detail.line1");
  const line2 = t("detail.line2");
  return (
    <div>
      <Helmet>
        <title>
          FlyZone | AI Powered IT Solutions for Sports & Entertainment Industry
        </title>
        <meta
          name="description"
          content=" Discover FlyZone's AI-driven IT solutions tailored for the sports and entertainment industry, enhancing engagement, operations, security, and fan experience."
        />
        <link rel="canonical" href="https://flyzone.ai/" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="main-hero-section layout-space ">
        <div className="container ">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="hero-details-box">
                <h1 className="title">
                  <Typewriter text={t("greeting")} className="mb-0" />
                </h1>
                <h2 className="sub-title">
                  {t("greeting")} <br></br> with AI-Driven Experiencessss
                </h2>
                <p className="des">
                  Flyzone specializes in delivering IT solutions tailored to the
                  unique needs of the sports and entertainment industry. Our
                  AI-driven solutions enable businesses to improve audience
                  engagement, streamline operations, and strengthen security. By
                  integrating advanced systems and innovative strategies, we
                  help organizations overcome challenges, adapt to change, and
                  achieve growth opportunities in a highly competitive
                  landscape.
                </p>
                <button className="btn" onClick={() => navigate("/contact-us")}>
                  <span className="me-3">Get Started</span>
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
      </div>

      {/* Section to be replaced  */}
      {/* <div className="main-hero-section layout-space ">
        <div className="container-xxl d-flex flex-column flex-sm-row gap-2 ">
          <HeroSection bg={BackgroundImg}>
            <img src={BackgroundImg} alt="" className=""></img>
            <OverlayContent>
              <h1>In Sports And Entertainment With AI-Driven Experiences</h1>
              <p>
                In Sports And Entertainment With AI-Driven Experiences In Sports
                And Entertainment With AI-Driven Experiences
              </p>
            </OverlayContent>
          </HeroSection>
          <HeroSub>
            <HeroCards>
              <img src={BannerImg2} alt="Banner" className="banner-img"></img>
              <p>
                in Sports and Entertainment with AI-Driven Experiences in Sports
                and Entertainment with AI-Driven Experiences 
              </p>
            </HeroCards>
            <HeroCards>
              <img src={BannerImg2} alt="Banner" className="banner-img"></img>
              <p>
                in Sports and Entertainment with AI-Driven Experiences in Sports
                and Entertainment with AI-Driven Experiences 
              </p>
            </HeroCards>
            <HeroCards>
              <img src={BannerImg2} alt="Banner" className="banner-img"></img>
              <p>
                in Sports and Entertainment with AI-Driven Experiences in Sports
                and Entertainment with AI-Driven Experiences 
              </p>
            </HeroCards>
          </HeroSub>
        </div>
      </div> */}

      {/* <div className="my-5">
        <UpcomingEvents />
      </div> */}

      <div>
        <StayHookedOnNextEvents />
      </div>

      <div className="container bg-overlay  ">
        <div className="container text-center pt-5">
          <h1 className="leaderboard-h1 ">
            {t("event")}
            <span> {t("leaderboard")}</span>
          </h1>
          <LeaderBoard label chatBox defaultChatState={true} pageType="home" />
        </div>
      </div>
      <OurPodcast />
      <FlyzoneMemories />
    </div>
  );
}
