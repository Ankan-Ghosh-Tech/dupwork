import { useEffect, useState } from "react";

import { Navigate } from "react-router-dom";
import axiosInstance from "../api/axios";


const AdminProtectedRoute = ({ children }) => {
    const [loading, setLoading] =
        useState(true);

    const [isAuth, setIsAuth] = useState(false);

    useEffect(() => {
        const check = async () => {
            try {
                await axiosInstance.get(
                    "/check-admin/auth"
                );

                setIsAuth(true);
            } catch {
                setIsAuth(false);
            } finally {
                setLoading(false);
            }
        };

        check();
    }, []);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (!isAuth) {
        return (
            <Navigate to="/databydupwork/admin/login" replace/>
        );
    }

    return children;
};

export default AdminProtectedRoute;
