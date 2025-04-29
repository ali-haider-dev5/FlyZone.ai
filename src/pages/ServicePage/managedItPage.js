import ServiceCard from "../../components/service/servicesCards";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";

const vaServices = [
  {
    title: "Network Management and Support",
    icon: Support,
    description:
      "Reliable connectivity is essential for every event, broadcast, and internal operation. We help manage, monitor, and maintain your networks to ensure consistent performance when it matters most.",
    link: "/services/admin-support",
  },
  {
    title: "IT Infrastructure Management",
    icon: Chat,
    description:
      "A strong IT foundation is essential for smooth event operations. We manage your full IT environment, from servers and networks to  cloud systems, ensuring everything runs efficiently.",
    link: "/services/communication-support",
  },
  {
    title: "24/7 Help Desk Support",
    icon: Calendar,
    description:
      "Get around-the-clock assistance for issues like password resets, access issues, and network troubleshooting. With an AI-powered ticketing system, we prioritize & resolve issues quickly.",
    link: "/services/calendar-management",
  },
  {
    title: "Event Technology Support",
    icon: Task,
    description:
      "Whether it's live events or tournaments, technology behind the scenes must work flawlessly. We provide support to help ensure event-related systems are ready, stable, and responsive.",
    link: "/services/task-coordination",
  },
  {
    title: "Secure Backup and Data Recovery",
    icon: Lead,
    description:
      "We implement secure cloud backups and rapid recovery systems to safeguard files, ticketing information, media assets, and communication records from unexpected disruptions.",
    link: "/services/lead-management",
  },
  {
    title: "Strengthening Security Across Every Touchpoint",
    icon: Team,
    description:
      "Security is critical when managing fan data, ticketing, and communications. We help protect your digital assets against threats, ensuring your organization maintains a strong security posture.",
  },
];

const managedIt = () => {
  return (
    <ServiceCard
      services={vaServices}
      topHeading="Keep"
      topSubheading="Business Operations"
      topHeadingg="Running Smoothly with Reliable Managed IT Services"
      topParagraph="Technology plays a critical role in delivering seamless events and managing operations. Flyzone’s Managed IT Services are built to support these needs with solutions that enhance and protect systems."
      sectionHeading="Our Deliverables"
      sectionParagraph="Flyzone provides end-to-end IT support specifically tailored to the demands of sports and entertainment organizations. We help keep your systems secure and available 24/7."
    />
  );
};

export default managedIt;
