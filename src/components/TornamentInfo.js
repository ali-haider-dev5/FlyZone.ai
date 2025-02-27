import React from "react";
import { motion } from "framer-motion";
import Line from "../assets/images/line.png";
import FlyZoneLogo from '../assets/images/Fly-Zone-Logo.png'

const TournamentInfo = ({ title, imgSrc, altText, description, date }) => {
  return (
    // <div className="container mt-4">
    //   <div className="row">
    //     <div className="col-sm-12 col-md-6">
    //       <div className="info-des-container">
    //         <h1 className="title">{title}</h1>
    //         <div className="des">
    //           <img src={imgSrc} alt="line" className="responsive-line" />
    //           <p className="text-center fw-bold">
    //             {date}
    //           </p>
    //         </div>
    //         <p className="events-para">{description}</p>
    //       </div>
    //     </div>
    //     <div className="col-sm-12 col-md-6">
    //       <motion.div
    //         className="info-img-container"
    //         initial={{ x: "100vw" }}
    //         animate={{ x: 0 }}
    //         transition={{ type: "spring", stiffness: 50 }}
    //       >
    //         <img src={altText} alt="fish" />
    //       </motion.div>
    //     </div>
    //   </div>
    // </div>
    <>
      <div className="container mt-4 add-z-index">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6">
            <div className="des-container">
              <h1 className="title">{title}</h1>
              <div className="des">
                <img src={Line} alt="line" className="responsive-line" />
                <p className="text-center fw-bold">
                  {date}
                </p>
              </div>
              <p className="events-para">
                {description}
              </p>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 col-lg-6 d-flex  flex-column gap-4 justify-content-center">
            <div className="d-flex justify-content-center mb-4">
              <img src={FlyZoneLogo} alt={altText} width='300'  />
            </div>

            <motion.div
              className="d-flex justify-content-center mt-4"
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 50 }}
            >
              <img src={imgSrc} alt={altText} width='400' />
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
};

export default TournamentInfo;
