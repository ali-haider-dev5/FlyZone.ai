import ServiceCard from "../../components/service/servicesCards";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";


const vaServices = [
  {
    title: "Workflow Automation",
    icon: Support,
    description:
      "Managing event planning, registrations, and operational tasks manually can slow down performance. We build automation systems that handle repetitive tasks, ensuring processes move efficiently.",
    link: "/services/admin-support", 
  },
  {
    title: "Custom-Built Chatbots",
    icon: Chat,
    description:
      "Our custom chatbots provide 24/7 support for fans, event attendees, or partners — answering common questions, assisting with registrations, and providing real-time updates.",
    link: "/services/communication-support",
  },
  {
    title: "Automation Systems to Streamline Your Operations",
    icon: Calendar,
    description:
      "We build custom automation systems such as scoring platforms, ranking dashboards, or event management tools that fit the specific operational needs of sports and entertainment events.",
    link: "/services/calendar-management",
  },
  {
    title: "Role-Based Access Controls (RBAC)",
    icon: Task,
    description:
      "Managing information access is essential for smooth operations and security. We implement RBAC within your automation systems to ensure that only the right people see & manage sensitive data.",
    link: "/services/task-coordination",
  },
  {
    title: "Automated Ticketing and Registration Processing",
    icon: Lead,
    description:
      "Handling thousands of ticket purchases and registrations manually can lead to delays. Our automated systems streamline the full process, from initial registration to confirmation and event updates.",
    link: "/services/lead-management",
  },
  {
    title: "Audience Interaction & Feedback Automation",
    icon: Team,
    description:
      "Post-event engagement and fan feedback are critical for continuous improvement. We automate surveys, feedback forms, and follow-ups to help you capture valuable audience insights without manual effort.",
   
  },
];

const automationPage = () => {
  return (
    <>
    <ServiceCard
      services={vaServices}
      topHeading="Helping"
      topSubheading="Organizations Streamline"
      topHeadingg="and Grow with AI-Powered Automation"
      topParagraph="Flyzone’s Automation Services are designed to eliminate repetitive tasks, simplify complex workflows, and reduce human errors — helping your team focus on creating better audience experiences."
      sectionHeading="Our Offerings"
      sectionParagraph="Flyzone’s automation solutions are built to support the complexity of sports & entertainment operations. We help you reduce manual workload across your operations."
    />
   
    </>
  );
};

export default automationPage;
