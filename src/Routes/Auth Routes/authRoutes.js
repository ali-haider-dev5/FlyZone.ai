import React from "react";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "../../Routes/Private Route/privateRoutes";
import DashboardLayout from "../../components/DashboardLayout";

import Login from "../../pages/auth/Login";
import SignUp from "../../pages/auth/SignUp";
import VerifyOtp from "../../pages/auth/VerifyOtp";
import Profile from "../../pages/profile";
import ProfileEdit from "../../pages/profileEdit";
import RegisterForm from "../../pages/RegisterForm";

import WestEndMeatFishMadnessRegistration from "../../pages/AdminPanel/WestEndMeat/WestEndMeatRegistration";
import { AdminLeaderBoard } from "../../pages/AdminPanel";
import TournamentRegistration from "../../pages/AdminPanel/AllRegistration";
import ForumsUploads from "../../pages/AdminPanel/ForumUploads";
import Applicants from "../../pages/AdminPanel/Applicants/applicants";
import EventsUpload from "../../pages/AdminPanel/EventUploads";
import ChubCayDetails from "../../pages/AdminPanel/ChubCayLeaderBoard/ChubCayDetails";

const AuthRoutes = () => {
  return (
    <Routes>
      {/* Private Authentication Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify/otp" element={<VerifyOtp />} />
        <Route path="/profile/detail" element={<Profile />} />
        <Route path="/profile/update" element={<ProfileEdit />} />
        <Route
          path="/west-end-meat/register/:event_id"
          element={<WestEndMeatFishMadnessRegistration />}
        />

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
          <Route path="/admin-dashboard/applicants" element={<Applicants />} />
          <Route path="/admin-dashboard/events" element={<EventsUpload />} />
          <Route path="/admin-dashboard/detail" element={<ChubCayDetails />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AuthRoutes;
