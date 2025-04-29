import ServiceCard from "../../components/service/servicesCards";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";

const vaServices = [
  {
    title: "Administrative Support",
    icon: Support,
    description:
      "Daily administrative tasks can slow down momentum if not handled efficiently. Our VAs take care of scheduling, email coordination, and internal organization, helping your team stay on track without the distractions",
    link: "/services/admin-support", 
  },
  {
    title: "Communication & Support",
    icon: Chat,
    description:
      "Responsive communication is critical when dealing with audiences, partners, or internal teams. Our VAs help manage conversations and ensure consistent, timely responses across all channels.",
    link: "/services/communication-support",
  },
  {
    title: "Calendar and Event Schedule Management",
    icon: Calendar,
    description:
      "Staying organized around games, shows, appearances, and meetings is critical. Our VAs help maintain schedules, send reminders, and update timelines in real time.",
    link: "/services/calendar-management",
  },
  {
    title: "Internal Task Coordination",
    icon: Task,
    description:
      "Making sure internal tasks move forward on time is critical. Our Virtual Assistants assist in assigning, following up, and organizing small team tasks to keep operations running smoothly.",
    link: "/services/task-coordination",
  },
  {
    title: "Lead Management",
    icon: Lead,
    description:
      "Flyzone VAs assist in lead tracking, outreach, and organizing sponsor touchpoints so that no business lead is left behind. We help prioritize leads and coordinate timely outreach efforts.",
    link: "/services/lead-management",
  },
  {
    title: "Coordination With Relevant Teams",
    icon: Team,
    description:
      "Our VAs help stay consistent by supporting content scheduling, publishing, and maintaining timelines for social media & web updates and coordinating and assigning tasks to the relevant teams.",
    link: "/services/team-coordination",
  },
];

const VirtualAssistantPage = () => {
  return (
    <ServiceCard
      services={vaServices}
      topHeading="Providing Reliable"
      topSubheading="Operational Support"
      topHeadingg="Through Expert Virtual Assistants"
      topParagraph="Running operations in sports and entertainment requires coordination and speed. Flyzone’s Virtual Assistants handle daily tasks, helping you stay organized and focused on delivering better experiences."
      sectionHeading="What Our Virtual Assistants Offer"
      sectionParagraph="Flyzone’s VAs understand the needs of the sports and entertainment industry, handling the background work that keeps events, partnerships, and audience engagement running smoothly."
    />
  );
};

export default VirtualAssistantPage;
