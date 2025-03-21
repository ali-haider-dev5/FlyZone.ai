import { Navigate, Outlet } from "react-router-dom";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../utils/helpers";

const PrivateRoute = () => {
  const token = getTokenFromLocalStorage()?.token;
  console.log(token, "token");
  return token ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
