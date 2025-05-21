import React, { lazy } from "react";
import { Route } from "react-router-dom";
import { getTokenFromLocalStorage } from "../../utils/helpers";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { EventProvider } from "../../pages/Events/DynamicEvent/EventContext";

const EventInformation = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.EventInformation,
  }))
);
const EventGallery = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.EventGallery,
  }))
);
const EventRules = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.EventRules,
  }))
);
const EventOptional = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.DynamicEventOptional,
  }))
);
const EventResortAndMarina = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.DynamicEventResortAndMarina,
  }))
);
const TeamDetails = lazy(() =>
  import("../../pages").then((module) => ({ default: module.TeamDetails }))
);
const BurunuRegistration = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.BurunuRegistration,
  }))
);

const WestEndMeatFishMadnessRegistration = lazy(() =>
  import("../../pages").then((module) => ({
    default: module.WestEndMeatFishMadnessRegistration,
  }))
);

const RegisterForm = lazy(() => import("../../pages/RegisterForm"));

const PrivateRoute = () => {
  const token = getTokenFromLocalStorage()?.token;
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
};

const TournamentRoutes = () => (
  <>
    <Route
      path="/tournaments/:slug"
      element={
        <EventProvider>
          <EventInformation />
        </EventProvider>
      }
    />
    <Route
      path="/tournaments/:slug/gallery"
      element={
        <EventProvider>
          <EventGallery />
        </EventProvider>
      }
    />
    <Route
      path="/tournaments/:slug/rules"
      element={
        <EventProvider>
          <EventRules />
        </EventProvider>
      }
    />
    <Route
      path="/tournaments/:slug/:customField"
      element={
        <EventProvider>
          <EventResortAndMarina />
        </EventProvider>
      }
    />
    <Route
      path="/west-end-meat-fish/register/:id"
      element={
        <EventProvider>
          <WestEndMeatFishMadnessRegistration />
        </EventProvider>
      }
    />

    <Route element={<PrivateRoute />}>
      <Route
        path="/tournaments/burunu-boma/register"
        element={<BurunuRegistration />}
      />
      <Route path="/teams/:id" element={<TeamDetails />} />
    </Route>

    <Route
      path="/register"
      element={
        <EventProvider>
          <RegisterForm />
        </EventProvider>
      }
    />
  </>
);

export default TournamentRoutes;
