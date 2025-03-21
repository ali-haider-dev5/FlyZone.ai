import React, { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "./utils/helpers";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import PrivateRoute from "./Routes/Private Route/privateRoutes";
import PublicRoute from "./Routes/Public Route/publicRoute";
import "./App.css";
import "./assets/css/home.css";
import Register from "./pages/Register";
import { ThemeProvider } from "styled-components";
import { Provider } from "react-redux";
import store from "./store/store";
import theme from "./styles/theme-variable";
import GlobalStyles from "./styles/global-styles";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import DashboardLayout from "./components/DashboardLayout";
import TournamentRegistration from "./pages/AdminPanel/AllRegistration";
import Registration from "./pages/AdminPanel/Registration";
// import InvoiceManagement from "./pages/AdminPanel/CouponManagement"; // Fixed Typo
import RegisterForm from "./pages/RegisterForm";
import ScrollToTop from "./components/ScrollToTop";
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
  WestEndMeatFishMadnessRegistration,
} from "./pages";
import { AdminLeaderBoard } from "./pages/AdminPanel";
import ForumsUploads from "./pages/AdminPanel/ForumUploads/index";
import Forum from "./pages/Forums";
import ForumDetail from "./pages/Forums/forumDetail";
import NotFound from "./pages/NotFound";
import VerifyOtp from "./pages/auth/VerifyOtp";
import Profile from "./pages/profile";
import ChatBotIcon from "./components/ChatBot/ChatBotIcon";
import Applicants from "./pages/AdminPanel/Applicants/applicants";
import EventsUpload from "./pages/AdminPanel/EventUploads/index";
import Footer from "./components/Footer";
import MainNavbar from "./components/MainNavbar";
import MiniNavbar from "./components/MiniNavbar";
import ProtectedRoute from "./protectedRoute";
import ChubCayDatails from "./pages/AdminPanel/ChubCayLeaderBoard/ChubCayDetails";
import SubCategoryTable from "./pages/Forums/subCategory";
import Category from "./pages/Forums/category";
import ProfileEdit from "./pages/profileEdit";
import OptionalMadness from "./pages/Events/WestEndMeatfishMadness/Optional";
import OptionalMania from "./pages/Events/WestEndMeatfishMania/Optional";
// import ReactGA from 'react-ga4';
// const TRACKING_ID = "G-BT8YXR9K8P";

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
  };

  // const PrivateRoute = () => {
  //   const token = getTokenFromLocalStorage()?.token;
  //   console.log(token,"token")
  //   return token ? <Outlet /> : <Navigate to="/login" />;
  // };

  // const PublicRoute = () => {
  //   const token = getTokenFromLocalStorage()?.token;
  //   return token ? <Navigate to="/" /> : <Outlet />;
  // };

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Router>
          {/* <AppWrapper /> */}
          <NavbarWrapper />
          <ScrollToTop />
          <ChatBotIcon />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-solutions" element={<OurSolution />} />
            <Route path="/events" element={<Events />} />
            <Route
              path="/registrations"
              element={<TournamentRegistrationsRecords />}
            />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/forums" element={<Forum />} />
            <Route path="/forum/detail/:id" element={<ForumDetail />} />
            <Route path="/forum/category/:id" element={<Category />} />
            <Route
              path="/forum/subcategory/:id"
              element={<SubCategoryTable />}
            />
            <Route path="/leaderboard" element={<LeaderBoard />} />

            {/* Wahoo Tournament Routes */}
            <Route path="/tournaments/wahoo-open" element={<WahooOpen />} />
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

            {/* Championship Tournament Routes */}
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

            {/* Chub Cay Tournament Routes */}
            <Route
              path="/tournaments/chub-cay-classic"
              element={<ChubClayClassicInformation />}
            />
            <Route
              path="/tournaments/chub-cay-classic/rules"
              element={<ChubClayClassicRules />}
            />
            <Route
              path="/tournaments/chub-cay-classic/gallery"
              element={<ChubClayClassicGallery />}
            />
            <Route
              path="/tournaments/chub-cay-invitational"
              element={<ChubClayInvitationalInformation />}
            />
            <Route
              path="/tournaments/chub-cay-invitational/rules"
              element={<ChubClayInvitationalRules />}
            />
            <Route
              path="/tournaments/chub-cay-invitational/gallery"
              element={<ChubClayInvitationalGallery />}
            />
            <Route
              path="/tournaments/chub-cay-open"
              element={<ChubClayOpenInformation />}
            />
            <Route
              path="/tournaments/chub-cay-open/rules"
              element={<ChubClayOpenRules />}
            />
            <Route
              path="/tournaments/chub-cay-open/gallery"
              element={<ChubClayOpenGallery />}
            />

            {/* West End Meatfish Tournament Routes */}
            <Route
              path="/tournaments/west-end-meatfish-madness"
              element={<WestEndMeatFishMadnessInfomation />}
            />
            <Route
              path="/tournaments/west-end-meatfish-madness/rules"
              element={<WestEndMeatFishMadnessRules />}
            />
            <Route
              path="/tournaments/west-end-meatfish-madness/optional"
              element={<OptionalMadness />}
            />
            <Route
              path="/tournaments/west-end-meatfish-madness/gallery"
              element={<WestEndMeatFishMadnessGallery />}
            />
            {/* <Route
              path="/west-end-meat/register/:event_id"
              element={<WestEndMeatFishMadnessRegistration />}
            /> */}
            <Route
              path="/tournaments/west-end-meatfish-mania"
              element={<WestEndMeatFishManiaInformation />}
            />
            <Route
              path="/tournaments/west-end-meatfish-mania/rules"
              element={<WestEndMeatFishManiaRules />}
            />
            <Route
              path="/tournaments/west-end-meatfish-mania/optional"
              element={<OptionalMania />}
            />
            <Route
              path="/tournaments/west-end-meatfish-mania/gallery"
              element={<WestEndMeatFishManiaGallery />}
            />

            {/* Authentication Routes */}
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify/otp" element={<VerifyOtp />} />
            <Route element={<PrivateRoute />}>
              <Route path="/profile/detail" element={<Profile />} />
              <Route path="/profile/update" element={<ProfileEdit />} />
              <Route
                path="/west-end-meat/register/:event_id"
                element={<WestEndMeatFishMadnessRegistration />}
              />
              {/* Any other protected user routes can go here */}
              <Route element={<DashboardLayout />}>
                <Route
                  path="/admin-dashboard/leaderboard"
                  element={<AdminLeaderBoard />}
                />
                <Route
                  path="/admin-dashboard/registration"
                  element={<TournamentRegistration />}
                />
                <Route
                  path="/admin-dashboard/forum-uploads"
                  element={<ForumsUploads />}
                />
                <Route
                  path="/admin-dashboard/applicants"
                  element={<Applicants />}
                />
                <Route
                  path="/admin-dashboard/events"
                  element={<EventsUpload />}
                />
                <Route
                  path="/admin-dashboard/detail"
                  element={<ChubCayDatails />}
                />
              </Route>
            </Route>

            <Route element={<ProtectedRoute />}></Route>

            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <HideFooter />
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
