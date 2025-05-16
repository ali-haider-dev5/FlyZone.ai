import React from "react";
import { useNavigate } from "react-router-dom";
import { Typewriter } from "../../utils/motion";
import { useTranslation } from "react-i18next";
import BackgroundImg from "../../assets/images/background-banner.jpg";

import UpcomingEvents from "../../components/UpcomingEvents";
import LeaderBoard from "../LeaderBoard/index";
import "../../assets/css/LeaderBoard.css";
import StayHookedOnNextEvents from "../../components/NextEvents/StayHookedOnNextEvents";
import OurPodcast from "../../components/OurPodcast";
import FlyzoneMemories from "../../components/FlyzoneMemories";
import { Helmet } from "react-helmet";
import { HeroCards, HeroSection, OverlayContent, HeroSub } from "./style";
import BannerImg2 from "../../assets/images/bg-banner-2.jpg";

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
      </div>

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
