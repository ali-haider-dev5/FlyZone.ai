import { Navigate, Outlet } from "react-router-dom";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../utils/helpers";
const PublicRoute = () => {
  const token = getTokenFromLocalStorage()?.token;
  return token ? <Navigate to="/" /> : <Outlet />;
};
export default PublicRoute;
