import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";

const VirtualAssistant = () => {
  const { t } = useTranslation();

  const vaServices = [
    {
      title: t('serviceVirtualAssistant.socialText'),
      icon: Support,
      description: t('serviceVirtualAssistant.socialDescription'),
      link: "/services/admin-support", 
    },
    {
      title: t('serviceVirtualAssistant.campaignText'),
      icon: Chat,
      description: t('serviceVirtualAssistant.campaignDescription'),
      link: "/services/communication-support",
    },
    {
      title: t('serviceVirtualAssistant.performanceText'),
      icon: Calendar,
      description: t('serviceVirtualAssistant.performanceDescription'),
      link: "/services/calendar-management",
    },
    {
      title: t('serviceVirtualAssistant.brandingText'),
      icon: Task,
      description: t('serviceVirtualAssistant.brandingDescription'),
      link: "/services/task-coordination",
    },
    {
      title: t('serviceVirtualAssistant.leadText'),
      icon: Lead,
      description: t('serviceVirtualAssistant.leadDescription'),
      link: "/services/lead-management",
    },
    {
      title: t('serviceVirtualAssistant.audienceText'),
      icon: Team,
      description: t('serviceVirtualAssistant.audienceDescription'),
      link: "", // No link for this service
    },
  ];

  return (
    <ServiceCard
      services={vaServices}
      topHeading={t('serviceVirtualAssistantCard.topHeading')}
      topSubheading={t('serviceVirtualAssistantCard.topSubheading')}
      topHeadingg={t('serviceVirtualAssistantCard.topHeadingg')}
      topParagraph={t('serviceVirtualAssistantCard.topParagraph')}
      sectionHeading={t('serviceVirtualAssistantCard.sectionHeading')}
      sectionParagraph={t('serviceVirtualAssistantCard.sectionParagraph')}
    />
  );
};

export default VirtualAssistant;
