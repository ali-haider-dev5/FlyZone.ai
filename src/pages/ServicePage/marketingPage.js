import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/social-media-icon.svg";
import Team from "../../assets/icons/compaign-coordination.svg";
import Lead from "../../assets/icons/performance-marketing.svg";
import Task from "../../assets/icons/visual-branding.svg";
import Chat from "../../assets/icons/audience-analysis.svg";
import LeadIcon from "../../assets/icons/lead-generation.svg";

const MarketingPage = () => {
  const { t } = useTranslation();

  const vaServices = [
    {
      title: t('serviceMarketing.socialText'),
      icon: Support,
      description: t('serviceMarketing.socialDescription'),
      link: "/services/admin-support", 
    },
    {
      title: t('serviceMarketing.campaignText'),
      icon: Team,
      description: t('serviceMarketing.campaignDescription'),
      link: "/services/communication-support",
    },
    {
      title: t('serviceMarketing.performanceText'),
      icon: Lead,
      description: t('serviceMarketing.performanceDescription'),
      link: "/services/calendar-management",
    },
    {
      title: t('serviceMarketing.brandingText'),
      icon: Task,
      description: t('serviceMarketing.brandingDescription'),
      link: "/services/task-coordination",
    },
    {
      title: t('serviceMarketing.leadText'),
      icon: LeadIcon,
      description: t('serviceMarketing.leadDescription'),
      link: "/services/lead-management",
    },
    {
      title: t('serviceMarketing.audienceText'),
      icon: Chat,
      description: t('serviceMarketing.audienceDescription'),
      link: "", // No link for this service
    },
  ];

  return (
    <ServiceCard
      services={vaServices}
      topHeading={t('serviceMarketingCard.topHeading')}
      topSubheading={t('serviceMarketingCard.topSubheading')}
      topHeadingg={t('serviceMarketingCard.topHeadingg')}
      topParagraph={t('serviceMarketingCard.topParagraph')}
      sectionHeading={t('serviceMarketingCard.sectionHeading')}
      sectionParagraph={t('serviceMarketingCard.sectionParagraph')}
    />
  );
};

export default MarketingPage;
