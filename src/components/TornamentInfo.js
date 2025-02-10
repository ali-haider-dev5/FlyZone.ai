import React from "react";
import { motion } from "framer-motion";
import Line from "../assets/images/line.png";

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
        <div className="container mt-4">
          <div className="row">
            <div className="col-sm-12 col-md-6">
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
            <div className="col-sm-12 col-md-6">
              <motion.div
                className="img-container"
                initial={{ x: "100vw" }}
                animate={{ x: 0 }}
                transition={{ type: "spring", stiffness: 50 }}
              >
                <img src={imgSrc} alt={altText} />
              </motion.div>
            </div>
          </div>
        </div>
    </>
  );
};

export default TournamentInfo;
