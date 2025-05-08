import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import ForumImage from "../../assets/forumImage.jpg";
import FlyZoneLogo from "../../assets/images/Fly-Zone-Logo.png";
import ForumTable from "../../components/ForumTable";
import "../../assets/css/forumTable.css";
import { Helmet } from "react-helmet";

export default function Forum() {
  const { t } = useTranslation();
  return (
    <>
         <Helmet>
            <title> Forums | FlyZone</title>
      
            <meta
              name="description"
              content="FlyZone powers sports and businesses with tailored IT, AI, and data solutions—enhancing operations, engagement, security, and long-term competitive growth."
            />
            <link rel="canonical" href="https://flyzone.ai/marketing" />
            <meta name="keywords" content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience" />
            <meta property="og:url" content="https://flyzone.ai/about-us" />
            <meta property="og:type" content="website" />
          </Helmet>
      <div className="container layout-space overflow-hidden">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6  mt-4">
            <div className="info-des-container">
              <h1 className=""> {t('forumsHeading')}</h1>
              <p>
              {t('forumsParagraph')}
              </p>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 col-lg-6 d-flex  flex-column gap-4 justify-content-center">
            <div className="d-flex justify-content-center">
              <img src={FlyZoneLogo} alt="flyzonelogo" width="300" />
            </div>
            <motion.div
              className="d-flex justify-content-center "
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 50 }}
            >
              <img src={ForumImage} alt="fish" width="300" />
            </motion.div>
          </div>
        </div>
      </div>
      <ForumTable />
    </>
  );
}
