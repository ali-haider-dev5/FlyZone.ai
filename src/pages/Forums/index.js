
import React from "react";
import { motion } from "framer-motion";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import ForumImage from '../../assets/forumImage.jpg'
import FlyZoneLogo from '../../assets/images/Fly-Zone-Logo.png'
import ForumTable from "../../components/ForumTable";
import UpcomingEvents from "../../components/UpcomingEvents";

export default function Forum() {
<<<<<<< HEAD
    return (
        <>
            <MiniNavbar />
            <MainNavbar />
            <div className="container mt-4 add-z-index">
                <div className="row">
                    <div className="col-sm-12 col-md-12 col-lg-6">
                        <div className="info-des-container">
                            <h1 className="">
                                {" "}
                                <b>Setting New Standards</b> in Sports and Entertainment with AI-Driven Experiences
                            </h1>
                            <p >
                                Flyzone specializes in delivering IT solutions tailored to the unique needs of the sports and entertainment industry. Our AI-driven solutions enable businesses to improve audience engagement, streamline operations, and strengthen security. By integrating advanced systems and innovative strategies, we help organizations overcome challenges, adapt to change, and achieve growth opportunities in a highly competitive landscape.
                            </p>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-12 col-lg-6 d-flex  flex-column gap-4 justify-content-center">
                        <div className="d-flex justify-content-center">
                            <img src={FlyZoneLogo} alt='flyzonelogo' width='300' />
                        </div>
                        <motion.div
                            className="d-flex justify-content-center "
                            initial={{ x: "100vw" }}
                            animate={{ x: 0 }}
                            transition={{ type: "spring", stiffness: 50 }}
                        >
                            <img src={ForumImage} alt="fish" width='300' />
                        </motion.div>
                    </div>
                </div>
=======
  return (
    <>
      <div className="container layout-space overflow-hidden">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6  mt-4">
            <div className="info-des-container">
              <h1 className=""> Join the Conversation and Have your Say!</h1>
              <p>
                Got something on your mind? Connect with a community of curious
                minds, share your unique viewpoints or start a new topic by
                creating your thread and keep the buzz alive with all other
                sparking angulars.
              </p>
>>>>>>> fe5bf2d (event manage)
            </div>
            <ForumTable title='Podcast'/>
            <ForumTable title='Podcast'/>
            <ForumTable title='Podcast'/>
            <ForumTable title='Podcast'/>
            <div className="mb-5">
            <UpcomingEvents/>

            </div>
            <Footer />
        </>
    );
}
