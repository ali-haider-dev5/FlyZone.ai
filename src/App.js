import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AuthLogin from "./pages/auth/Login";
import AuthRegister from "./pages/auth/Register";
import Registration from "./pages/AdmainPanel/Registration";
import InvoiceManagement from "./pages/AdmainPanel/CouponManagemen";
import TeamRegister from "./pages/AdmainPanel/TeamRegister";
import ScrollToTop from "./components/ScrollToTop";
import LeaderBoardAdmin from "./pages/AdmainPanel/LeaderBoard";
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
  WestEndMeatFishInfomation,
  WestEndMeatFishMadness,
  WestEndMeatFishMania,
  WestEndMeatFishRules
} from "./pages";
import Forum from "./pages/Forums";
import ForumDetail from "./pages/Forums/forumDetail";

// May no 08 --> Meat fish Mania
function App() {
  return (
    <Router>
      <ScrollToTop />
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
          path="/tournaments/chub-clay"
          element={<ChubClayInfomation />}
        />
        <Route
          path="/tournaments/chub-clay-classic"
          element={<ChubClayClassic />}
        />
        <Route
          path="/tournaments/chub-clay-invitational"
          element={<ChubClayInvitational />}
        />
        <Route
          path="/tournaments/chub-clay-open"
          element={<ChubClayOpen />}
        />
        <Route
          path="/tournaments/chub-clay/rules"
          element={<ChubClayRules />}
        />
        {/* west End Meatfish Tourament Routes */}
        <Route
          path="/tournaments/west-end-meatfish"
          element={<WestEndMeatFishInfomation />}
        />
        <Route
          path="/tournaments/west-end-meatfish-mania"
          element={<WestEndMeatFishMania />}
        />
        <Route
          path="/tournaments/west-end-meatfish-madness"
          element={<WestEndMeatFishMadness />}
        />
        <Route
          path="/tournaments/west-end-meatfish/rules"
          element={<WestEndMeatFishRules />}
        />
           <Route path="/auth/login" element={<AuthLogin />} />
           <Route path="/auth/register" element={<AuthRegister />} />

        {/* <Route
          path="/admin-dashboard/registration"
          element={<Registration />} 
        /> */}
        {/* <Route
          path="/admin-dashboard/coupon-management"
          element={<InvoiceManagement />}
        /> */}
        {/* <Route path="/login" element={<Login />} />
        <Route path="/events/register" element={<Register />} /> */}
        <Route
          path="/admin-dashboard/leaderboard"
          element={<LeaderBoardAdmin />}
        />
        <Route
          path="/admin-dashboard/registerform"
          element={<TeamRegister />}
        />
        {/* <Route path="/upload-receipt" element={<UploadReceipt />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
