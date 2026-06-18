import { Navigate } from "react-router-dom";
import { UseAuth } from "./AuthContext";

const PublicRoute = ({ children }) => {

    const {
        isAuthenticated
    } = UseAuth();

    return isAuthenticated
        ? <Navigate
            to="/"
            replace
        />
        : children;
};

export default PublicRoute;