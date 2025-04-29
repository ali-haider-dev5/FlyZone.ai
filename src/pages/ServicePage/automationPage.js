import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/automation-systems.svg";
import Support from "../../assets/icons/workflow-automation.svg";
import Team from "../../assets/icons/audience-interaction.svg";
import Lead from "../../assets/icons/automated-ticketing.svg";
import Task from "../../assets/icons/role-based-access.svg";
import Chat from "../../assets/icons/custom-bulit.svg";

const AutomationPage = () => {
  const { t } = useTranslation();
  const vaServices = [
    {
      title: t('serviceAutomation.socialText'),
      icon: Support,
      description: t('serviceAutomation.socialDescription'),
      link: "/services/admin-support", 
    },
    {
      title: t('serviceAutomation.campaignText'),
      icon: Chat,
      description: t('serviceAutomation.campaignDescription'),
      link: "/services/communication-support",
    },
    {
      title: t('serviceAutomation.performanceText'),
      icon: Calendar,
      description: t('serviceAutomation.performanceDescription'),
      link: "/services/calendar-management",
    },
    {
      title: t('serviceAutomation.brandingText'),
      icon: Task,
      description: t('serviceAutomation.brandingDescription'),
      link: "/services/task-coordination",
    },
    {
      title: t('serviceAutomation.leadText'),
      icon: Lead,
      description: t('serviceAutomation.leadDescription'),
      link: "/services/lead-management",
    },
    {
      title: t('serviceAutomation.audienceText'),
      icon: Team,
      description: t('serviceAutomation.audienceDescription'),
      link: "",
    },
  ];

  return (
    <ServiceCard
      services={vaServices}
      topHeading={t('serviceAutomationCard.topHeading')}
      topSubheading={t('serviceAutomationCard.topSubheading')}
      topHeadingg={t('serviceAutomationCard.topHeadingg')}
      topParagraph={t('serviceAutomationCard.topParagraph')}
      sectionHeading={t('serviceAutomationCard.sectionHeading')}
      sectionParagraph={t('serviceAutomationCard.sectionParagraph')}
    />
  );
};

export default AutomationPage;
