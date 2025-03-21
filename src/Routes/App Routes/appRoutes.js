import React from "react";
import { Route, Routes } from "react-router-dom";
import {
  Home,
  OurSolution,
  Events,
  TournamentRegistrationsRecords,
  AboutUs,
  ContactUs,
  LeaderBoard,
  WahooOpen,
  WahooOpenGallery,
  WahooOpenResortAndMarina,
  WahooOpenRules,
  ChampionShip,
  ChampionShipGallery,
  ChampionShipResortAndMarina,
  ChampionShipRules,
  WestEndMeatFishMadnessInfomation,
  WestEndMeatFishMadnessRules,
  WestEndMeatFishMadnessGallery,
  WestEndMeatFishManiaInformation,
  WestEndMeatFishManiaRules,
  WestEndMeatFishManiaGallery,
  ChubClayClassicInformation,
  ChubClayClassicRules,
  ChubClayClassicGallery,
  ChubClayOpenInformation,
  ChubClayOpenRules,
  ChubClayOpenGallery,
  ChubClayInvitationalInformation,
  ChubClayInvitationalRules,
  ChubClayInvitationalGallery,
} from "../../pages";
import Forum from "../../pages/Forums";
import ForumDetail from "../../pages/Forums/forumDetail";
import NotFound from "../../pages/NotFound";
import Category from "../../pages/Forums/category";
import SubCategoryTable from "../../pages/Forums/subCategory";
import ProtectedRoute from "../../protectedRoute";
import DashboardLayout from "../../components/DashboardLayout";
import { AdminLeaderBoard } from "../../pages/AdminPanel";
import TournamentRegistration from "../../pages/AdminPanel/AllRegistration";
import ForumsUploads from "../../pages/AdminPanel/ForumUploads";
import Applicants from "../../pages/AdminPanel/Applicants/applicants";
import EventsUpload from "../../pages/AdminPanel/EventUploads";
import ChubCayDatails from "../../pages/AdminPanel/ChubCayLeaderBoard/ChubCayDetails";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/our-solutions" element={<OurSolution />} />
      <Route path="/events" element={<Events />} />
      <Route path="/registrations" element={<TournamentRegistrationsRecords />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/forums" element={<Forum />} />
      <Route path="/forum/detail/:id" element={<ForumDetail />} />
      <Route path="/forum/category/:id" element={<Category />} />
      <Route path="/forum/subcategory/:id" element={<SubCategoryTable />} />
      <Route path="/leaderboard" element={<LeaderBoard />} />

      {/* Wahoo Open Tournament Routes */}
      <Route path="/tournaments/wahoo-open" element={<WahooOpen />} />
      <Route path="/tournaments/wahoo-open/gallery" element={<WahooOpenGallery />} />
      <Route path="/tournaments/wahoo-open/rules" element={<WahooOpenRules />} />
      <Route path="/tournaments/wahoo-open/resort-and-marina" element={<WahooOpenResortAndMarina />} />

      {/* Championship Tournament Routes */}
      <Route path="/tournaments/championship" element={<ChampionShip />} />
      <Route path="/tournaments/championship/resort-and-marina" element={<ChampionShipResortAndMarina />} />
      <Route path="/tournaments/championship/rules" element={<ChampionShipRules />} />
      <Route path="/tournaments/championship/gallery" element={<ChampionShipGallery />} />

      {/* Chub Cay Tournament Routes */}
      <Route path="/tournaments/chub-cay-classic" element={<ChubClayClassicInformation />} />
      <Route path="/tournaments/chub-cay-classic/rules" element={<ChubClayClassicRules />} />
      <Route path="/tournaments/chub-cay-classic/gallery" element={<ChubClayClassicGallery />} />
      <Route path="/tournaments/chub-cay-invitational" element={<ChubClayInvitationalInformation />} />
      <Route path="/tournaments/chub-cay-invitational/rules" element={<ChubClayInvitationalRules />} />
      <Route path="/tournaments/chub-cay-invitational/gallery" element={<ChubClayInvitationalGallery />} />
      <Route path="/tournaments/chub-cay-open" element={<ChubClayOpenInformation />} />
      <Route path="/tournaments/chub-cay-open/rules" element={<ChubClayOpenRules />} />
      <Route path="/tournaments/chub-cay-open/gallery" element={<ChubClayOpenGallery />} />

     

      {/* 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
