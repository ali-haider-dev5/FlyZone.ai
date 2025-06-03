import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Typewriter } from "../../utils/motion";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

import LeaderBoard from "../LeaderBoard/index";
import StayHookedOnNextEvents from "../../components/NextEvents/StayHookedOnNextEvents";
import OurPodcast from "../../components/OurPodcast";
import FlyzoneMemories from "../../components/FlyzoneMemories";
import { useGetAllRSSMutation } from "../../features/blog/api";

import {
  HeroSection,
  HeroSub,
  HeroCards,
  OverlayContent,
  HeroCardLink,
} from "./style";

import "../../assets/css/LeaderBoard.css";
import BackgroundImg from "../../assets/images/background-banner.jpg";
import BannerImg2 from "../../assets/images/banner-background.svg";
import HomeMain from "../../assets/images/HomeMain.png";
import GetStartedButtonArrowImage from "../../assets/images/get-started-btn-arrow.png";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [allBlogRss, setAllBlogRss] = useState([]);
  const [getAllRSS] = useGetAllRSSMutation();

  const line1 = t("detail.line1");
  const line2 = t("detail.line2");

  useEffect(() => {
    const allRss = async () => {
      try {
        const response = await getAllRSS().unwrap();
        setAllBlogRss(response.rssFields || []);
        console.log("RSS Response:", response);
      } catch (error) {
        console.error("Error fetching RSS:", error);
      }
    };
    allRss();
  }, []);

  const sortedRss = [...allBlogRss].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const firstRss = sortedRss.length > 0 ? sortedRss[0] : null;
  const remainingRss = sortedRss.length > 1 ? sortedRss.slice(1) : [];

  return (
    <div>
      <Helmet>
        <title>
          FlyZone | AI Powered IT Solutions for Sports & Entertainment Industry
        </title>
        <meta
          name="description"
          content="Discover FlyZone's AI-driven IT solutions tailored for the sports and entertainment industry, enhancing engagement, operations, security, and fan experience."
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
                  <Typewriter text={t("welcome")} className="mb-0" />
                </h1>
                <h2 className="sub-title">
                  {line1}
                  <br /> {line2}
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
                  alt="Start1"
                  className="start-1"
                  animate={{ x: ["0px", "10px", "0px"] }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start1}
                  alt="Start2"
                  className="start-2"
                  animate={{ x: ["0px", "10px", "0px"] }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start2}
                  alt="Start3"
                  className="start-3"
                  animate={{ x: ["0px", "10px", "0px"] }}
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
      {/* <div className="main-hero-section layout-space">
        <div className="container-xxl d-flex flex-column flex-sm-row gap-2">
          {firstRss && (
            <HeroSection to={`/rss-blogs/${firstRss.id}`}>
              <img src={firstRss.imageUrl || BannerImg2} alt={firstRss.title} />
              <OverlayContent>
                <h1>{firstRss.title}</h1>
                <p dangerouslySetInnerHTML={{ __html: firstRss.description }} />
              </OverlayContent>
            </HeroSection>
          )}

          <HeroSub>
            {remainingRss.map((item, index) => (
              <HeroCardLink to={`/rss-blogs/${item.id}`} key={index}>
                <HeroCards>
                  <img
                    src={item.imageUrl || BannerImg2}
                    alt={item.title}
                    className="banner-img "
                  />
                  <p>{item.description}</p>
                </HeroCards>
              </HeroCardLink>
            ))}
          </HeroSub>
        </div>
      </div> */}

      <div>
        <StayHookedOnNextEvents />
      </div>

      <div className="container bg-overlay">
        <div className="container text-center pt-5">
          <h1 className="leaderboard-h1 ">
            {t("event")} <span>{t("leaderboard")}</span>
          </h1>
          <LeaderBoard label chatBox defaultChatState={true} pageType="home" />
        </div>
      </div>

      <OurPodcast />
      <FlyzoneMemories />
    </div>
  );
}
