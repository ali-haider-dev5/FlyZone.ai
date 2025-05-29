import OurPodcastPageWrpper from "./style";
import { useTranslation } from "react-i18next";
import OurPodcast from "../../components/OurPodcast/index";
import { Helmet } from "react-helmet";

function PodcastPage() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>Podcast | FlyZone</title>
        <meta
          name="description"
          content=" Discover FlyZone's AI-driven IT solutions tailored for the sports and entertainment industry, enhancing engagement, operations, security, and fan experience."
        />
        <link rel="canonical" href="https://flyzone.ai/" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <OurPodcastPageWrpper>
        <div className="service-page-section">
          <div className="container py-5 service-page"></div>
          <section className="services-section ">
            <OurPodcast></OurPodcast>
          </section>
        </div>
      </OurPodcastPageWrpper>
    </>
  );
}

export default PodcastPage;
