import ServiceCard from "../../components/service/servicesCards";
import { useTranslation } from "react-i18next";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";
import { Helmet } from "react-helmet";

const VirtualAssistant = () => {
  const { t } = useTranslation();

  const vaServices = [
    {
      title: t("serviceVirtualAssistant.socialText"),
      icon: Support,
      description: t("serviceVirtualAssistant.socialDescription"),
      link: "/services/admin-support",
    },
    {
      title: t("serviceVirtualAssistant.campaignText"),
      icon: Chat,
      description: t("serviceVirtualAssistant.campaignDescription"),
      link: "/services/communication-support",
    },
    {
      title: t("serviceVirtualAssistant.performanceText"),
      icon: Calendar,
      description: t("serviceVirtualAssistant.performanceDescription"),
      link: "/services/calendar-management",
    },
    {
      title: t("serviceVirtualAssistant.brandingText"),
      icon: Task,
      description: t("serviceVirtualAssistant.brandingDescription"),
      link: "/services/task-coordination",
    },
    {
      title: t("serviceVirtualAssistant.leadText"),
      icon: Lead,
      description: t("serviceVirtualAssistant.leadDescription"),
      link: "/services/lead-management",
    },
    {
      title: t("serviceVirtualAssistant.audienceText"),
      icon: Team,
      description: t("serviceVirtualAssistant.audienceDescription"),
      link: "", // No link for this service
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Virtual Assistant Services for Sports Operations | FlyZone
        </title>
        <meta
          name="description"
          content=" FlyZone’s expert VAs support scheduling, lead tracking, task coordination, and admin work—keeping your sports or event operations organized and running smoothly."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/managed-it" />
        <meta property="og:type" content="website" />
      </Helmet>
      <ServiceCard
        services={vaServices}
        topHeading={t("serviceVirtualAssistantCard.topHeading")}
        topSubheading={t("serviceVirtualAssistantCard.topSubheading")}
        topHeadingg={t("serviceVirtualAssistantCard.topHeadingg")}
        topParagraph={t("serviceVirtualAssistantCard.topParagraph")}
        sectionHeading={t("serviceVirtualAssistantCard.sectionHeading")}
        sectionParagraph={t("serviceVirtualAssistantCard.sectionParagraph")}
      />
    </>
  );
};

export default VirtualAssistant;
