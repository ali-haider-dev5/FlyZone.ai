import Line from "../assets/images/service-line.png";
import { useTranslation } from "react-i18next";
function GetService() {
  const { t } = useTranslation();
  return (
    <div className="container">
      <div className="get-service flex-column">
        <h1>
          {t('achieveYourGoal')}<br/>
          <span>
          {t('intelligent')}
          </span>
        </h1>
        <img src={Line} alt="" className="mb-4 mt-2 service-line" />
        <a className="service-btn" href="/contact-us">
        {t('bookMeeting')}
        </a>
      </div>
    </div>
  );
}

export default GetService;
