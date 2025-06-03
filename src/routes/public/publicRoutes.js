import { Route } from "react-router-dom";
import AuthRoutes from "./authRoutes";
import ForumRoutes from "./formRoutes";
import TournamentRoutes from "./tournamentRoutes";

import {
  Home,
  OurSolution,
  Events,
  AboutUs,
  ContactUs,
  LeaderBoard,
} from "../../pages";
import VirtualAssistant from "../../pages/ServicePage/virtualAssistantPage";
import Marketing from "../../pages/ServicePage/marketingPage";
import Automation from "../../pages/ServicePage/automationPage";
import Managed from "../../pages/ServicePage/managedItPage";
import PodcastPage from "../../pages/Podcast";
import BlogPage from "../../pages/Blogs";
import BlogDetailPage from "../../components/BlogPosts/BlogDetailsPage";
import RssBlogDetailPage from "../../components/BlogPosts/RssBlogDetailsPage";

const PublicRoutes = () => (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/our-solutions" element={<OurSolution />} />
    <Route path="/events" element={<Events />} />
    <Route path="/about-us" element={<AboutUs />} />
    <Route path="/contact-us" element={<ContactUs />} />
    <Route path="/leaderboard" element={<LeaderBoard />} />
    <Route path="/virtual-assistant" element={<VirtualAssistant />} />
    <Route path="/marketing" element={<Marketing />} />
    <Route path="/automation" element={<Automation />} />
    <Route path="/managed-it" element={<Managed />} />
    <Route path="/podcasts" element={<PodcastPage />} />
    <Route path="/blogs" element={<BlogPage />} />
    <Route path="/blogs/:id" element={<BlogDetailPage />} />
    <Route path="/rss-blogs/:id" element={<RssBlogDetailPage />} />

    {AuthRoutes()}
    {ForumRoutes()}

    {TournamentRoutes()}
  </>
);

export default PublicRoutes;
