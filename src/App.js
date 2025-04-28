import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import "./assets/css/home.css";
import Register from "./pages/Register";

import Login from "./pages/auth/Login";
import TournamentRegistration from './pages/AdmainPanel/AllRegistration'
import AuthLogin from "./pages/auth/Login";
import AuthRegister from "./pages/auth/Register";
import Registration from "./pages/AdmainPanel/Registration";
import InvoiceManagement from "./pages/AdmainPanel/CouponManagemen";
import RegisterForm from './pages/RegisterForm';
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
import Applicants from "./pages/Applicants/applicants";
import ProtectedRoute from "./protectedRoute";
import ChubCayDatails from "./pages/AdmainPanel/ChubCayLeaderBoard/ChubCayDetails";

// May no 08 --> Meat fish Mania
function App() {
  const [top, setTop] = useState(true);
  const NavbarWrapper = () => {
    const location = useLocation();
    const hideNavbar =
      location.pathname.includes("tournaments") ||
      location.pathname.includes("admin-dashboard") ||
      location.pathname === "/login" ||
      location.pathname === "/signup";

    const hideFooter = location.pathname.includes("admin-dashboard");

    return !hideNavbar ? (
      <div className={`${top ? "" : "add-box-shadow"} fixed-navbar`}>
        <MiniNavbar />
        <MainNavbar />
      </div>
    ) : null;
  };

  const HideFooter = () => {
    const location = useLocation();
    const hideFooter =
      location.pathname.includes("admin-dashboard") ||
      location.pathname === "/login" ||
      location.pathname === "/signup";
    return hideFooter ? null : <Footer />;
  };

  // useEffect(() => {
  //   ReactGA.initialize(TRACKING_ID);
  //   ReactGA.send("pageview");;
  // }, [])

  useEffect(() => {
    const scrollHandler = () => {
      window.scrollY > 10 ? setTop(false) : setTop(true);
    };
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, [top]);

  const AppWrapper = () => {
    const [top, setTop] = useState(true);
    const navigate = useNavigate(); // Now safe to use
    const location = useLocation(); // Used for Navbar visibility

    useEffect(() => {
      checkIsUserLoggedIn(navigate);
    }, []);

    const checkIsUserLoggedIn = async (navigate) => {
      const tokenValidation = await getTokenFromLocalStorage();
      if (!tokenValidation?.token) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      const isAdmin = await IsAdminLoggedIn();
      if (!isAdmin) {
        navigate("/");
      }
    };
  }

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
        {/* Waho Tournament Routes */}
        <Route
          path="/tournaments/wahoo-open"
          element={<WahooOpen />}
        />
        <Route
          path="/tournaments/wahoo-open/gallery"
          element={<WahooOpenGallery />}
        />
        <Route
          path="/tournaments/wahoo-open/rules"
          element={<WahooOpenRules />}
        />
        <Route
          path="/tournaments/wahoo-open/resort-and-marina"
          element={<WahooOpenResortAndMarina />}
        />

        {/* ChampionShip Tournament Routes */}

        <Route
          path="/tournaments/championship"
          element={<ChampionShip />}
        />
        <Route
          path="/tournaments/championship/resort-and-marina"
          element={<ChampionShipResortAndMarina />}
        />
        <Route
          path="/tournaments/championship/rules"
          element={<ChampionShipRules />}
        />
        <Route
          path="/tournaments/championship/gallery"
          element={<ChampionShipGallery />}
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
          <Route
          path="/register"
          element={<RegisterForm />}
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

        <Route element={<ProtectedRoute />}>
          <Route
            path="/admin-dashboard/leaderboard"
            element={<AdminLeaderBoard />}
          />
          <Route
            path="/admin-dashboard/registration"
            element={<TournamentRegistration />}
          />
          <Route
            path="/admin-dashboard/applicants"
            element={<Applicants />}
          />
          <Route
            path="/admin-dashboard/detail"
            element={<ChubCayDatails />}
          />
        </Route>

        {/* <Route
          path="/admin-dashboard/chub-clay-classic/registration"
          element={<ClassicRegistration />}
        /> */}
        <Route path="*" element={<NotFound />} />
        {/* <Route path="/upload-receipt" element={<UploadReceipt />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
