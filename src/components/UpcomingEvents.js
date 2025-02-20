import React from "react";
import Correct from "../assets/correct.svg";
import Blue from "../assets/images/blue-marlin.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import '../assets/css/upComingEvent.css'
const UpcomingEvents = () => {

  return (
    <div className="mb-4">
      <h1 className="upcoming-event-head">Upcoming <span>Events</span></h1>
      <div id="carouselExampleDark" class="carousel carousel-dark slide" data-bs-ride="carousel">
        <div class="carousel-indicators  ">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <div className="container d-flex mt-5 flex-column  flex-xl-row gap-5 events-inner">
              <div className="hero-left p-lg-5 p-3 pb-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className="  d-none  mb-5 d-lg-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  className="upcoming-image"
                  src={Blue}
                  alt="fish"
                  // width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
          <div class="carousel-item ">
            <div className="container d-flex mt-5 flex-column  flex-xl-row gap-5 events-inner">
              <div className="hero-left p-lg-5 p-3 pb-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className="  d-none  mb-5 d-lg-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  className="upcoming-image"
                  src={Blue}
                  alt="fish"
                  // width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
          <div class="carousel-item">
            <div className="container d-flex mt-5 flex-column  flex-xl-row gap-5 events-inner">
              <div className="hero-left p-lg-5 p-3 pb-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" width={30} />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className="  d-none  mb-5 d-lg-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  className="upcoming-image"
                  src={Blue}
                  alt="fish"
                  // width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpcomingEvents;
