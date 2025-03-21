import React from "react";
import { Route } from "react-router-dom";
import { Navigate, Outlet } from "react-router-dom";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../../utils/helpers";
import ProfileRoutes from "./profileRoutes";
import AdminRoutes from "./adminRoutes";
import DashboardLayout from "../../../components/DashboardLayout";

const AppRoutes = () => {
  const PrivateRoute = () => {
    const token = getTokenFromLocalStorage()?.token;
    return token ? <Outlet /> : <Navigate to="/login" />;
  };
  return(
  <Route element={<PrivateRoute />}>
    {ProfileRoutes()}
    <Route element={<DashboardLayout />}>
      {AdminRoutes()}
    </Route>
  </Route>
)};

export default AppRoutes;
