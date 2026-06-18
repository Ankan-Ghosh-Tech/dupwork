import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";

const LinkedInCallback = () => {

    const navigate = useNavigate();

    useEffect(() => {

        const login = async () => {

            try {

                const params =
                    new URLSearchParams(
                        window.location.search
                    );

                const code =
                    params.get("code");

                if (!code) {
                    return;
                }

                const response =
                    await axiosInstance.post(
                        "/auth/linkedin",
                        {
                            code
                        }
                    );

                if (response.data.success) {

                    localStorage.setItem(
                        "accessToken",
                        response.data.token
                    );

                    localStorage.setItem(
                        "user",
                        JSON.stringify(
                            response.data.user
                        )
                    );

                    navigate("/");

                }

            } catch (error) {
                console.log(error.message);
            }

        };

        login();

    }, []);

    return <h1>Logging in...</h1>;
};

export default LinkedInCallback;