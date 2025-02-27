import React from "react";
import { motion } from "framer-motion";
import EventsNavbar from "../../../components/EventsNavbar";
import Footer from "../../../components/Footer";
import Line from "../../../assets/images/line.png";
import Fish from "../../../assets/images/information-group-01.png";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import Dockage from "../../../components/dockage";
import FlyZoneLogo from '../../../assets/images/Fly-Zone-Logo.png'

const ChubInformation = () => {
  return (
    <div>
      {/* Hero section */}
      <section className="info-hero-container">
        <img className="info-bg" src={EventInformationBg} alt="fish" />
        <EventsNavbar basePath="/events" links="chub" />

        <div className="container mt-4 add-z-index">
          <div className="row">
            <div className="col-sm-12 col-md-6">
              <div className="info-des-container">
                <h1 className="title">
                  {" "}
                  Tournament <br></br> Information
                </h1>
                <img className="responsive-line" src={Line} alt="line" />
                <p className="events-para">
                  Fly Zone Fishing is excited to announce the Chub Cay
                  Tournament Series, a trio of premier fishing events set to
                  take place at the beautiful Chub Cay Marina and Resort in the
                  Bahamas. The series begins with the Chub Cay Classic from
                  <strong style={{ fontWeight: "bold" }}>
                    {" "}
                    March 13th to 15th
                  </strong>
                  , followed by the Chub Cay Open from{" "}
                  <strong style={{ fontWeight: "bold" }}>
                    March 27th to 29th
                  </strong>
                  , and concludes with the exclusive Chub Cay Invitational from{" "}
                  <strong style={{ fontWeight: "bold" }}>
                    April 11th to 13th
                  </strong>
                  . <br></br>
                  <br></br> Known for its crystal-clear waters, diverse marine
                  life, and exceptional fishing opportunities, Chub Cay offers
                  an ideal setting for both competitors and families seeking a
                  memorable fishing experience. Each event combines thrilling
                  competition, breathtaking scenery, and a celebration of sport
                  fishing in one of the world’s most picturesque destinations.
                </p>
              </div>
            </div>
            <div className="col-sm-12 col-md-12 col-lg-6 d-flex  flex-column gap-4 justify-content-center">
            <div className="d-flex justify-content-center">
              <img src={FlyZoneLogo} alt='flyzonelogo' width='300'  />
            </div>

            <motion.div
              className="d-flex justify-content-center "
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 50 }}
            >
              <img src={Fish} alt="fish" width='300' />
            </motion.div>

          </div>
            {/* <div className="col-sm-12 col-md-6">
              <motion.div
                className="info-img-container"
                initial={{ x: "100vw" }}
                animate={{ x: 0 }}
                transition={{ type: "spring", stiffness: 50 }}
              >
                <img src={Fish} alt="fish" />
              </motion.div>
            </div> */}
          </div>
        </div>
      </section>
      <Dockage />
      <Footer />
    </div>
  );
};

export default ChubInformation;
