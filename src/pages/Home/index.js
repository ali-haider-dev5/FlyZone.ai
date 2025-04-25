import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Typewriter } from "../../utils/motion";

import HomeMain from "../../assets/images/HomeMain.png";
import GetStartedButtonArrowImage from "../../assets/images/get-started-btn-arrow.png";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";
import UpcomingEvents from "../../components/UpcomingEvents";
import LeaderBoard from "../LeaderBoard/index";
import "../../assets/css/LeaderBoard.css";
import StayHookedOnNextEvents from "../../components/NextEvents/StayHookedOnNextEvents";
import OurPodcast from "../../components/OurPodcast";
import FlyzoneMemories from "../../components/FlyzoneMemories";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Main Section */}
      <div className="main-hero-section layout-space ">
        <div className="container ">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="hero-details-box">
                <h1 className="title">
                  <Typewriter text="Setting New Standards" className="mb-0" />
                </h1>
                <h2 className="sub-title">
                  in Sports and Entertainment <br></br> with AI-Driven
                  Experiences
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
      <div className="my-5">
        <UpcomingEvents />
      </div>

      <div>
        <StayHookedOnNextEvents />
      </div>

      <div className=" bg-image-section">
        <div className="container bg-overlay ">
          <div className="container text-center pt-5">
            <h1 className="leaderboard-h1 text-white">
              Events<span> Leaderboard</span>
            </h1>
          </div>
          <LeaderBoard label chatBox defaultChatState={true} pageType="home" />
        </div>
      </div>
      <OurPodcast />
      {/* <FlyzoneMemories /> */}
    </div>
  );
}
