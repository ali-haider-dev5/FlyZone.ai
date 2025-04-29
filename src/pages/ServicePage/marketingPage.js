import ServiceCard from "../../components/service/servicesCards";
import Calendar from "../../assets/icons/calendar.svg";
import Support from "../../assets/icons/support-icon.svg";
import Team from "../../assets/icons/team-icon.svg";
import Lead from "../../assets/icons/lead-icon.svg";
import Task from "../../assets/icons/in-task-icon.svg";
import Chat from "../../assets/icons/chat-icon.svg";

const vaServices = [
  {
    title: "Social Media and Digital Presence Management",
    icon: Support,
    description:
      "Keeping fans informed and engaged online is essential. We help plan social media content around event schedules, match days, tours, and launches — ensuring timely updates across all online platforms.",
    link: "/services/admin-support", 
  },
  {
    title: "Campaign Coordination Support",
    icon: Chat,
    description:
      "Running successful marketing campaigns takes planning, timing, and follow-through. Our marketing team helps manage campaign workflows, ensuring messaging reaches the right audience.",
    link: "/services/communication-support",
  },
  {
    title: "Performance Marketing for Event Promotion",
    icon: Calendar,
    description:
      "Every campaign tied to a game or event needs to be measured and improved. We assist by tracking ad performance and monitoring engagement rates to boost event attendance.",
    link: "/services/calendar-management",
  },
  {
    title: "Visual Branding",
    icon: Task,
    description:
      "We assist in managing event branding, visuals, sponsorship placements, and campaign materials to maintain a consistent and professional image across platforms.",
    link: "/services/task-coordination",
  },
  {
    title: "Lead Generation",
    icon: Lead,
    description:
      "We help track and organize lead generation efforts, ensuring outreach is followed up efficiently and potential partners or fans are engaged. Our team manages inbound leads from campaigns and promotions.",
    link: "/services/lead-management",
  },
  {
    title: "Audience Analysis and Customer Insights",
    icon: Team,
    description:
      "Understanding your audience is key to making better decisions around events, marketing, and partnerships. We help collect and organize feedback to give you clearer insights into fan behavior and preferences.",
   
  },
];

const marketingPage = () => {
  return (
    <ServiceCard
      services={vaServices}
      topHeading="Supporting Audience"
      topSubheading="Growth and Engagement"
      topHeadingg="Through Targeted Marketing"
      topParagraph="Flyzone’s marketing services are designed to help you reach audiences, build loyalty, and create stronger partnerships. Our team supports the marketing work that drives visibility and long-term success."
      sectionHeading="What Our Marketing Services Offer"
      sectionParagraph="Flyzone’s marketing support is built around the unique needs of your business. We help you stay connected to fans and partners while maintaining a strong online presence."
    />
  );
};

export default marketingPage;
