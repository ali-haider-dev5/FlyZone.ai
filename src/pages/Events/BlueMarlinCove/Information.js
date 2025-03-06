import React from "react";
import { motion } from "framer-motion";
import EventsNavbar from "../../../components/EventsNavbar";
import Footer from "../../../components/Footer";
import Dockage from "../../../components/dockage";
import Line from "../../../assets/images/line.png";
import Fish from "../../../assets/images/information-group-image.png";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import FlyZoneLogo from '../../../assets/images/Fly-Zone-Logo.png'


const Information = () => {
  const [top, setTop] = useState(true);


  return (
    <div>
      {/* Hero section */}
      <section className="info-hero-container">
        <img className="info-bg" src={EventInformationBg} alt="fish" />
        <EventsNavbar basePath="/events" links="wahoo" />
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
                  Fly Zone Fishing proudly announces the launch of the Blue
                  Marlin Cove Wahoo Open and Blue Marlin Cove Wahoo
                  Championship, a premier wahoo fishing tournament series set
                  against the stunning backdrop of West End, Bahamas. Scheduled
                  for
                  <strong style={{ fontWeight: "bold" }}>
                    January 16th thru the 18th 2025
                  </strong>{" "}
                  and the Championship on{" "}
                  <strong style={{ fontWeight: "bold" }}>
                    February 13th thru 15th, 2025,
                  </strong>{" "}
                  this inaugural series promises an exhilarating competition for
                  anglers and a captivating spectacle for spectators.
                  <br></br> <br></br>
                  Fly Navarro, Tournament Director, expressed enthusiasm about
                  the upcoming event, stating, The Blue Marlin Cove Wahoo Open
                  and Blue Marlin Cove Wahoo Championship is poised to be a
                  game-changer in the world of wahoo fishing tournaments. Were
                  bringing together top-tier anglers and a stunning location for
                  an unforgettable experience.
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
    </div>
  );
};

export default Information;
