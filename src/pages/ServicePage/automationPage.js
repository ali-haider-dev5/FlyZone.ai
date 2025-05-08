import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/automation-systems.svg";
import Support from "../../assets/icons/workflow-automation.svg";
import Team from "../../assets/icons/audience-interaction.svg";
import Lead from "../../assets/icons/automated-ticketing.svg";
import Task from "../../assets/icons/role-based-access.svg";
import Chat from "../../assets/icons/custom-bulit.svg";
import { Helmet } from "react-helmet";

const AutomationPage = () => {
  const { t } = useTranslation();
  const vaServices = [
    {
      title: t("serviceAutomation.socialText"),
      icon: Support,
      description: t("serviceAutomation.socialDescription"),
      link: "/services/admin-support",
    },
    {
      title: t("serviceAutomation.campaignText"),
      icon: Chat,
      description: t("serviceAutomation.campaignDescription"),
      link: "/services/communication-support",
    },
    {
      title: t("serviceAutomation.performanceText"),
      icon: Calendar,
      description: t("serviceAutomation.performanceDescription"),
      link: "/services/calendar-management",
    },
    {
      title: t("serviceAutomation.brandingText"),
      icon: Task,
      description: t("serviceAutomation.brandingDescription"),
      link: "/services/task-coordination",
    },
    {
      title: t("serviceAutomation.leadText"),
      icon: Lead,
      description: t("serviceAutomation.leadDescription"),
      link: "/services/lead-management",
    },
    {
      title: t("serviceAutomation.audienceText"),
      icon: Team,
      description: t("serviceAutomation.audienceDescription"),
      link: "",
    },
  ];

  return (
    <>
      <Helmet>
        <title>AI Automation Services for Events & Operations | FlyZone</title>
        <meta
          name="description"
          content="FlyZone’s AI automation helps sports organizations reduce manual work—optimize workflows, manage access, automate registrations, and enhance audience feedback."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/automation" />
        <meta property="og:type" content="website" />
      </Helmet>
      <ServiceCard
        services={vaServices}
        topHeading={t("serviceAutomationCard.topHeading")}
        topSubheading={t("serviceAutomationCard.topSubheading")}
        topHeadingg={t("serviceAutomationCard.topHeadingg")}
        topParagraph={t("serviceAutomationCard.topParagraph")}
        sectionHeading={t("serviceAutomationCard.sectionHeading")}
        sectionParagraph={t("serviceAutomationCard.sectionParagraph")}
      />
    </>
  );
};

export default AutomationPage;
