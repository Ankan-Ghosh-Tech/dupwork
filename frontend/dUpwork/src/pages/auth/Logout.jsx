// Logout.jsx

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UseAuth } from "../../context/AuthContext";

const Logout = () => {

    const navigate = useNavigate();

    const {
        setUser,
        setIsAuthenticated
    } = UseAuth();

    useEffect(() => {

        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");

        setUser(null);
        setIsAuthenticated(false);

        navigate("/", { replace: true });

    }, []);

    return null;
};

export default Logout;