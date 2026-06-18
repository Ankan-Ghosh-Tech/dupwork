import { GoogleLogin } from '@react-oauth/google'
import { FaLinkedin } from "react-icons/fa6";
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { UseAuth } from '../../context/AuthContext';


const Continue_with = () => {
    const redirect = useNavigate();

    const {
        setUser,
        setIsAuthenticated
    } = UseAuth();

    const googleSuccess = async (
        googleResponse
    ) => {

        try {

            const response =
                await axiosInstance.post(
                    "/auth/google",
                    {
                        token:
                            googleResponse.credential
                    }
                );

            if (response.data.success) {

                localStorage.setItem(
                    "accessToken",
                    response.data.token
                );

                setUser(
                    response.data.user
                );

                setIsAuthenticated(
                    true
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user)
                );

                console.log(
                    JSON.parse(localStorage.getItem("user"))
                );



                redirect("/");
            }

        } catch (error) {

            console.log(
                error.message
            );
        }
    };

    const loginWithLinkedIn = () => {

        const clientId =
            import.meta.env.VITE_LINKEDIN_CLIENT_ID;

        const redirectUri =
            "http://localhost:5173/linkedin/callback";

        const scope =
            "openid profile email";

        const state =
            Math.random().toString(36).substring(2);

        window.location.href =
            `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
                redirectUri
            )}&scope=${encodeURIComponent(
                scope
            )}&state=${state}`;
    };

    return (
        <>
            <GoogleLogin
                shape="circle"
                size="large"
                onSuccess={googleSuccess}
                onError={() => {
                    alert("Login failed");
                }}
            />
            <button
                onClick={loginWithLinkedIn}
                className=" relative w-full border  border-zinc-300 rounded-full  bg-white  hover:bg-blue-50 
              transition flex items-center justify-center  text-gray-700 text-sm font-medium py-3 " >
                <FaLinkedin className=" absolute left-3 text-xl  text-gray-900 " />Continue with Linkedin
            </button>
        </>
    )
}

export default Continue_with;
