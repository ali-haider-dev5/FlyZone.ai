import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";

import ChubInformation from "./pages/Event/Information";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Registration from "./pages/AdmainPanel/Registration";
import InvoiceManagement from "./pages/AdmainPanel/CouponManagemen";
import TeamRegister from "./pages/AdmainPanel/TeamRegister";
// import UploadReceipt from "./pages/UploadReceipt";
import ScrollToTop from "./components/ScrollToTop";
import LeaderBoardAdmin from "./pages/AdmainPanel/LeaderBoard";
import ChubClayClassic from "./pages/Event/ChubClayClassic";
import ChubClayOpen from "./pages/Event/ChubClayOpen";
import ChubClayInvitations from "./pages/Event/ChubClayInvitational";
import ChubRules from "./pages/Event/Rules";
import WestInformation from "./pages/Event-West/Information";
import WestEndMeatfish from "./pages/Event-West/WestEndMeatfish";
import WestEndMadness from "./pages/Event-West/WestEndMadness";
import WestRules from "./pages/Event-West/Rules";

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
} from "./pages";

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
        <Route path="/leaderboard" element={<LeaderBoard />} />
        {/* Blue Marlin Cove Tournament Routes */}
        <Route
          path="/tournaments/blue-marlin-cove/wahoo"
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
        <Route path="/tournaments/chub-clay" element={<ChubInformation />} />
        <Route
          path="/tournaments/chub-clay-classic"
          element={<ChubClayClassic />}
        />
        <Route path="/tournaments/chub-clay-open" element={<ChubClayOpen />} />
        <Route
          path="/tournaments/chub-clay-invitational"
          element={<ChubClayInvitations />}
        />
        <Route path="/tournaments/chub-clay/rules" element={<ChubRules />} />
        {/* west End Meatfish Tourament Routes */}
        <Route
          path="/tournaments/west-end-meatfish"
          element={<WestInformation />}
        />
        <Route
          path="/tournaments/west-end-meatfish-mania"
          element={<WestEndMeatfish />}
        />
        <Route
          path="/tournaments/west-end-meatfish-madness"
          element={<WestEndMadness />}
        />
        <Route
          path="/tournaments/west-end-meatfish/rules"
          element={<WestRules />}
        />

        {/* <Route path="/events/Register" element={<Register />} /> */}
        <Route path="/login" element={<Login />} />
        {/* <Route
          path="/admin-dashboard/registration"
          element={<Registration />} 
        /> */}
        {/* <Route
          path="/admin-dashboard/coupon-management"
          element={<InvoiceManagement />}
        /> */}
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
