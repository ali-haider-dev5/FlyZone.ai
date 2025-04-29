// import { motion } from "framer-motion";
// import GetService from "../../components/GetService";
// // Images
// import Solution1 from "../../assets/images/solution.png";

// export default function OurSolution() {
//   return (
//     <div>
//       {/* Our Solution */}
//       <div className="our-solutions-page">
//         <div className="text-center">
//           <h1 className="main-title">
//             We provide perfect IT Solutions & Technology for
//             any Business
//           </h1>
//           <p className="main-des">
//             Every business deserves solutions that match its ambition. At
//             Flyzone, Our IT expertise and innovative technology empower
//             organizations to overcome challenges, seize new
//             opportunities, and thrive in today’s competitive environment. Be
//             part of a journey where success is redefined!
//           </p>
//         </div>

//         <div className="container my-5 our-solution-section d-flex  flex-column flex-lg-row gap-5" id="about-us-section">
//           <div className="details-box">
//             <h2 className="title">
//               Sports <span>App</span>
//             </h2>
//             <p className="des">
//               Flyzone redefines how sports organizations manage events and
//               performance tracking. Our Sports App is designed to simplify
//               scoring systems, streamline event registration, and provide
//               efficient management solutions. Whether it’s keeping scores
//               accurate or managing complex event logistics, our app
//               ensures you stay organized, efficient, and focused on what
//               matters most—delivering an exceptional sports experience.
//             </p>
//             <ul>
//               <li>Real-time performance tracking</li>
//               <li>Streamlined Event Registration</li>
//               <li>Manage schedules, logistics, and more</li>
//             </ul>
//           </div>
//           <div className="solution-img">
//             <motion.img
//               src={Solution1}
//               alt="Fish"
//               className="solution-motion"
//               initial={{ x: "400%" }}
//               animate={{
//                 x: "0%",
//               }}
//               transition={{
//                 type: "spring",
//                 stiffness: 50,
//                 damping: 20,
//                 duration: 5,
//               }}
//             />
//           </div>
//         </div>
//       </div>
//       <GetService />
//     </div>
//   );
// }

import React from "react";
import Marketing from "../../assets/icons/marketing-icon.svg";
import { Link } from "react-router-dom";
import Auto from "../../assets/icons/auto-icon.svg";
import IT from "../../assets/icons/it-icon.svg";
import VA from "../../assets/icons/va-icon.svg";
import MarketingImg from "../../assets/images/marketing.svg";
import ITImg from "../../assets/images/IT.svg";
import VAImg from "../../assets/images/VA.svg";
import AutoImg from "../../assets/images/auto.svg";
import WhatNext from "../../components/NextEvents/StayHookedOnNextEvents";

const ServiceCard = () => {
  const services = [
    {
      title: "Marketing",
      description:
        "We help you grow your presence through focused marketing. From managing campaign coordination to assisting with audience outreach and brand partnerships, our services help you connect with fans, sponsors, and partners more effectively.",
      icon: Marketing,
      image: MarketingImg,
      link: "/marketing",
    },
    {
      title: "Managed IT Services",
      description:
        "Reliable technology is crucial for smooth operations. Our managed IT services keep your systems running securely and efficiently, offering support with network management, cloud solutions, cybersecurity, and event technology.",
      icon: IT,
      image: ITImg,
      link: "/managed-it",
    },
    {
      title: "Automation",
      description:
        "Our automation solutions simplify complex processes, helping sports & entertainment organizations reduce manual work. From streamlining ticketing operations to automating event workflows, we design smart systems that make everyday operations easier.",
      icon: Auto,
      image: AutoImg,
      link: "/automation",
    },
    {
      title: "Virtual Assistants",
      description:
        "Flyzone’s VAs provide the dependable support you need to manage schedules, communication, and operational tasks. Trained to understand the specific demands of the sports and entertainment world, our VAs handle essential background work.",
      icon: VA,
      image: VAImg,
      link: "/virtual-assistant",
    },
  ];

  return (
    <div className="service-page-section">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center  mt-5">
          <h2 className="fw-light">
            Advancing <span className="fw-bold">Sports & Entertainment</span>
            <br />
            Industry Through Intelligent Solutions
          </h2>
          <p className="mt-4 va-text" style={{}}>
            Flyzone delivers tailored IT solutions that help sports and
            entertainment businesses run more efficiently, engage audiences, and
            stay secure. With a focus on automating workflows, we empower
            organizations to lead with confidence in a fast-moving industry.
          </p>
        </div>
      </div>
      <section className="services-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Services We Offer</h2>
            <p className="section-subtitle">
              At Flyzone, we deliver smart solutions that help sports and
              entertainment businesses simplify operations, strengthen
              connections, and drive growth.
            </p>
          </div>

          <div className="container">
            <div className="row">
              {services.map((service, index) => (
                <div
                  className="col-12 d-flex flex-column flex-md-row align-items-center gap-4 mb-5"
                  key={index}
                >
                  {/* IMAGE */}
                  <div
                    className={`col-md-4 ${
                      index % 2 !== 0 ? "order-md-2" : ""
                    }`}
                  >
                    <div className="service-image-wrapper">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="img-fluid service-image"
                      />
                    </div>
                  </div>

                  {/* TEXT CONTENT */}
                  <div
                    className={`col-md-8 d-flex flex-column justify-content-center ${
                      index % 2 !== 0 ? "order-md-1" : ""
                    }`}
                  >
                    <div className="services-card">
                      <img
                        src={service.icon}
                        alt="icon"
                        className="service-icon mb-3"
                      />
                      <h5 className="service-title">{service.title}</h5>
                      <p className="service-description">
                        {service.description}
                      </p>
                      <Link to={service.link}>
                        <button className="btn btn-outline-primary learn-more-btnn mt-3">
                          Learn More
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <WhatNext/>    
    </div>
  );
};

export default ServiceCard;
