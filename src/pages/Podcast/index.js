import React from "react";
import OurPodcastPageWrpper from "./style";
import { useTranslation } from "react-i18next";
import OurPodcast from "../../components/OurPodcast/index";

function PodcastPage() {
  const { t } = useTranslation();

  return (
    <OurPodcastPageWrpper>
      <div className="service-page-section">
        <div className="container-fluid py-5 service-page"></div>
        <section className="services-section ">
          <OurPodcast></OurPodcast>
        </section>
      </div>
    </OurPodcastPageWrpper>
  );
}

export default PodcastPage;
