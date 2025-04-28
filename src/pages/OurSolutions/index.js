import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import GetService from "../../components/GetService";
// Images
import Solution1 from "../../assets/images/solution.png";

export default function OurSolution() {
  const { t } = useTranslation(); 
  return (
    <div>
      {/* Our Solution */}
      <div className="our-solutions-page">
        <div className="text-center">
          <h1 className="main-title">
            {t('itSolutionsTitle')}
          </h1>
          <p className="main-des">
          {t('itSolutionsDescription')}
          </p>
        </div>

        <div className="container my-5 our-solution-section d-flex  flex-column flex-lg-row gap-5" id="about-us-section">
          <div className="details-box">
            <h2 className="title">
              {t('sportsAppTitle')}
            </h2>
            <p className="des">
            {t('sportsAppDescription')}
            </p>
            <ul>
              <li> {t('features.realTimePerformanceTracking')}</li>
              <li>{t('features.streamlinedEventRegistration')}</li>
              <li>{t('features.manageSchedules')}</li>
            </ul>
          </div>
          <div className="solution-img">
            <motion.img
              src={Solution1}
              alt="Fish"
              className="solution-motion"
              initial={{ x: "400%" }}
              animate={{
                x: "0%",
              }}
              transition={{
                type: "spring",
                stiffness: 50,
                damping: 20,
                duration: 5,
              }}
            />
          </div>
        </div>
      </div>
      <GetService />
    </div>
  );
}
