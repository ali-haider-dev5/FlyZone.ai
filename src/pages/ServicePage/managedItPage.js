import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/24-help-desk.svg";
import Support from "../../assets/icons/netwoek-mangement.svg";
import Team from "../../assets/icons/team-icon.svg";
import LeadIcon from "../../assets/icons/secure-backup.svg";
import Task from "../../assets/icons/secure-backup.svg";
import Chat from "../../assets/icons/it-infrastructure.svg";
import AcrossEvery from "../../assets/icons/across-every.svg";
import EventTechnology from "../../assets/icons/event-technology.svg";

const ManagedPage = () => {
  const { t } = useTranslation();

  const vaServices = [
    {
      title: t('serviceManaged.socialText'),
      icon: Support,
      description: t('serviceManaged.socialDescription'),
      link: "/services/admin-support", 
    },
    {
      title: t('serviceManaged.campaignText'),
      icon: Chat,
      description: t('serviceManaged.campaignDescription'),
      link: "/services/communication-support",
    },
    {
      title: t('serviceManaged.performanceText'),
      icon: Calendar,
      description: t('serviceManaged.performanceDescription'),
      link: "/services/calendar-management",
    },
    {
      title: t('serviceManaged.brandingText'),
      icon: EventTechnology,
      description: t('serviceManaged.brandingDescription'),
      link: "/services/task-coordination",
    },
    {
      title: t('serviceManaged.leadText'),
      icon: LeadIcon,
      description: t('serviceManaged.leadDescription'),
      link: "/services/lead-management",
    },
    {
      title: t('serviceManaged.audienceText'),
      icon: AcrossEvery,
      description: t('serviceManaged.audienceDescription'),
      link: "", // No link for this service
    },
  ];

  return (
    <ServiceCard
      services={vaServices}
      topHeading={t('serviceManagedCard.topHeading')}
      topSubheading={t('serviceManagedCard.topSubheading')}
      topHeadingg={t('serviceManagedCard.topHeadingg')}
      topParagraph={t('serviceManagedCard.topParagraph')}
      sectionHeading={t('serviceManagedCard.sectionHeading')}
      sectionParagraph={t('serviceManagedCard.sectionParagraph')}
    />
  );
};

export default ManagedPage;
