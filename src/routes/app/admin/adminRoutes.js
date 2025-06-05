import React, { lazy } from "react";
import { Route } from "react-router-dom";

// Lazy load components for the admin section
// const AdminLeaderBoard = lazy(() => import("../../../pages/AdminPanel"));
const TournamentRegistration = lazy(() =>
  import("../../../pages/AdminPanel/dynamicRegistration/AllRegistration.js")
);
const ForumsUploads = lazy(() =>
  import("../../../pages/AdminPanel/ForumUploads")
);
const Applicants = lazy(() =>
  import("../../../pages/AdminPanel/Applicants/applicants")
);
const EventsUpload = lazy(() =>
  import("../../../pages/AdminPanel/EventUploads")
);
const AllFishScoreDetails = lazy(() =>
  import("../../../pages/AdminPanel/dynamicLeaderboard/AllFishScore.js")
);
const LeaderBoard = lazy(() =>
  import("../../../pages/AdminPanel/LeaderBoard.js")
);

const PaymentDetails = lazy(() =>
  import("../../../pages/AdminPanel/PaymentDetails")
);
const Tournaments = lazy(() =>
  import("../../../pages/AdminPanel/Tournaments/tournaments.js")
);
const TournamentsDetails = lazy(() =>
  import(
    "../../../pages/AdminPanel/Tournaments/tournamentsDetails/tournamentsDetails.js"
  )
);

const AddEvent = lazy(() =>
  import("../../../pages/AdminPanel/Tournaments/AddEvent")
);
const ViewEvent = lazy(() =>
  import("../../../pages/AdminPanel/Tournaments/ViewEvent")
);

const Blogs = lazy(() =>
  import("../../../pages/AdminPanel/Blogs/AllBlogsPage.js")
);
const BlogDetail = lazy(() =>
  import("../../../pages/AdminPanel/Blogs/BlogDetailPage.js")
);
const BlogAdd = lazy(() =>
  import("../../../pages/AdminPanel/Blogs/CreateBlogPage.js")
);
const Boats = lazy(() =>
  import("../../../pages/AdminPanel/Charter/AllCharterBoats.js")
);

const AddScoring = lazy(() =>
  import("../../../pages/AdminPanel/Scoring/AddScoring/index.js")
);

const Scorings = lazy(() =>
  import("../../../pages/AdminPanel/Scoring/scoring.js")
);
const ViewScoring = lazy(() =>
  import("../../../pages/AdminPanel/Scoring/ViewScoring/index.js")
);
const EditScoring = lazy(() =>
  import("../../../pages/AdminPanel/Scoring/EditScoring/index.js")
);
const AdminRoutes = () => (
  <>
    {/* <Route path="/admin-dashboard/leaderboard" element={<AdminLeaderBoard />} /> */}
    <Route
      path="/admin-dashboard/registration"
      element={<TournamentRegistration />}
    />
    <Route path="/admin-dashboard/leaderboard" element={<LeaderBoard />} />
    <Route
      path="/admin-dashboard/payment-details"
      element={<PaymentDetails />}
    />

    <Route path="/admin-dashboard/forum-uploads" element={<ForumsUploads />} />
    <Route path="/admin-dashboard/applicants" element={<Applicants />} />
    <Route path="/admin-dashboard/events" element={<EventsUpload />} />
    <Route path="/admin-dashboard/all/socre/detail" element={<AllFishScoreDetails />} />
    <Route path="/admin-dashboard/tournaments" element={<Tournaments />} />
    <Route
      path="/admin-dashboard/tournaments/tournaments-details/:id"
      element={<TournamentsDetails />}
    />
    <Route
      path="/admin-dashboard/tournaments/tournaments-details/add-event/:id"
      element={<AddEvent />}
    />
    <Route
      path="/admin-dashboard/tournaments/tournaments-details/view-event/:id"
      element={<ViewEvent />}
    />

    <Route path="/admin-dashboard/blogs" element={<Blogs />} />
    <Route path="/admin-dashboard/blogs/create" element={<BlogAdd />} />
    <Route path="/admin-dashboard/blogs/:id" element={<BlogDetail />} />
    <Route path="/admin-dashboard/boats" element={<Boats />} />

    <Route path="/admin-dashboard/scoring" element={<Scorings />} />
    <Route path="/admin-dashboard/scoring/add-score" element={<AddScoring />} />
    <Route
      path="/admin-dashboard/scoring/details/:id"
      element={<ViewScoring />}
    />
    <Route path="/admin-dashboard/scoring/edit/:id" element={<EditScoring />} />
  </>
);

export default AdminRoutes;
