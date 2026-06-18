import { Navigate } from "react-router-dom";
import { UseAuth } from "./AuthContext";

const PrivateRoute = ({ children }) => {

   const {
      isAuthenticated
   } = UseAuth();

   return isAuthenticated
      ? children
      : <Navigate
           to="/login"
           replace
        />;
};

export default PrivateRoute;