import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import "./assets/css/home.css";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import AuthLogin from "./pages/auth/Login";
import AuthRegister from "./pages/auth/Register";
import Registration from "./pages/AdmainPanel/Registration";
import InvoiceManagement from "./pages/AdmainPanel/CouponManagemen";
import ScrollToTop from "./components/ScrollToTop";
// import UploadReceipt from "./pages/UploadReceipt";
import {
  Home,
  OurSolution,
  Events,
  TournamentRegistrationsRecords,
  AboutUs,
  ContactUs,
  LeaderBoard,
  BlueMarlinCoveInformation,
  BlueMarlinCoveWahooOpen,
  BlueMarlinCoveChampionShip,
  BlueMarlinCoveRules,
  BlueMarlinCoveResortAndMarina,
  BlueMarlinCoveGallery,
  ChubClayInfomation,
  ChubClayInvitational,
  ChubClayOpen,
  ChubClayClassic,
  ChubClayRules,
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
} from "./pages";
import {
  WahooOpenRegistration,
  ClassicRegistration,
  AdminLeaderBoard,
} from "./pages/AdmainPanel";
import Forum from "./pages/Forums";
import ForumDetail from "./pages/Forums/forumDetail";
import NotFound from "./pages/NotFound";
import VerifyOtp from "./pages/auth/VerifyOtp";
import Profile from "./pages/profile";
import ChatBotIcon from "./components/ChatBot/ChatBotIcon";

// May no 08 --> Meat fish Mania
function App() {
  return (
    <Router>
      <ScrollToTop />
      <ChatBotIcon />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-solutions" element={<OurSolution />} />
        <Route path="/events" element={<Events />} />
        <Route
          path="/tournaments/registrations"
          element={<TournamentRegistrationsRecords />}
        />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/forums" element={<Forum />} />
        <Route path="/forum/detail" element={<ForumDetail />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
        {/* Blue Marlin Cove Tournament Routes */}
        <Route
          path="/tournaments/blue-marlin-cove"
          element={<BlueMarlinCoveInformation />}
        />
        <Route
          path="/tournaments/blue-marlin-cove-wahoo-open"
          element={<BlueMarlinCoveWahooOpen />}
        />
        <Route
          path="/tournaments/blue-marlin-cove-championship"
          element={<BlueMarlinCoveChampionShip />}
        />
        <Route
          path="/tournaments/blue-marlin-cove/resort-and-marina"
          element={<BlueMarlinCoveResortAndMarina />}
        />
        <Route
          path="/tournaments/blue-marlin-cove/rules"
          element={<BlueMarlinCoveRules />}
        />
        <Route
          path="/tournaments/blue-marlin-cove/gallery"
          element={<BlueMarlinCoveGallery />}
        />

        {/* Chub Clay Tournament Routes */}
        <Route
          path="/tournaments/chub-clay-classic"
          element={<ChubClayClassicInformation />}
        />
        <Route
          path="/tournaments/chub-clay-classic/rules"
          element={<ChubClayClassicRules />}
        />
        <Route
          path="/tournaments/chub-clay-classic/gallery"
          element={<ChubClayClassicGallery />}
        />
        <Route
          path="/tournaments/chub-clay-invitational"
          element={<ChubClayInvitationalInformation />}
        />
        <Route
          path="/tournaments/chub-clay-invitational/rules"
          element={<ChubClayInvitationalRules />}
        />
        <Route
          path="/tournaments/chub-clay-invitational/gallery"
          element={<ChubClayInvitationalGallery />}
        />
        <Route
          path="/tournaments/chub-clay-open"
          element={<ChubClayOpenInformation />}
        />
        <Route
          path="/tournaments/chub-clay-open/rules"
          element={<ChubClayOpenRules />}
        />
        <Route
          path="/tournaments/chub-clay-open/gallery"
          element={<ChubClayOpenGallery />}
        />

        {/* west End Meatfish Tourament Routes */}
        <Route
          path="/tournaments/west-end-meatfish-madness"
          element={<WestEndMeatFishMadnessInfomation />}
        />
        <Route
          path="/tournaments/west-end-meatfish-madness/rules"
          element={<WestEndMeatFishMadnessRules />}
        />
        <Route
          path="/tournaments/west-end-meatfish-madness/gallery"
          element={<WestEndMeatFishMadnessGallery />}
        />
        <Route
          path="/tournaments/west-end-meatfish-mania"
          element={<WestEndMeatFishManiaInformation />}
        />
        <Route
          path="/tournaments/west-end-meatfish-mania/rules"
          element={<WestEndMeatFishManiaRules />}
        />
        <Route
          path="/tournaments/west-end-meatfish-mania/gallery"
          element={<WestEndMeatFishManiaGallery />}
        />

        {/* <Route
          path="/admin-dashboard/registration"
          element={<Registration />} 
        /> */}
        {/* <Route
          path="/admin-dashboard/coupon-management"
          element={<InvoiceManagement />}
        /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile/detail" element={<Profile />} />
        <Route path="/verify/otp" element={<VerifyOtp />} />
        {/* Admin Routes */}
        <Route
          path="/admin-dashboard/leaderboard"
          element={<AdminLeaderBoard />}
        />
        <Route
          path="/admin-dashboard/blue-marline-cove-wahoo-open/registration"
          element={<WahooOpenRegistration />}
        />
        <Route
          path="/admin-dashboard/chub-clay-classic/registration"
          element={<ClassicRegistration />}
        />
        <Route path="*" element={<NotFound />} />
        {/* <Route path="/upload-receipt" element={<UploadReceipt />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
