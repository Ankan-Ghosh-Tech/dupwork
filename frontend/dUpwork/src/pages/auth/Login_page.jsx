import { useState } from "react";
import {
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import Continue_with from "../../components/auth/Continue_with";
import { UseAuth } from "../../context/AuthContext";

const Login_page = () => {

  // SET USER AND LOCAL STORAGE TO GET THE USER EVERY WARE IN THE FRONT-END APP
  const { setUser, setIsAuthenticated } = UseAuth();
  const redirect = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loinForm_data, setLoinForm_data] = useState({
    email: "",
    password: ""
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setLoinForm_data((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Send the form data
      let response = await axiosInstance.post("/login/form-data", loinForm_data);

      // If success fully login the set user token in the localstorage.
      if (response.data.success) {
        localStorage.setItem(
          "accessToken",
          response.data.token
        );
        setUser(response.data.user);
        setIsAuthenticated(true);
        redirect("/"); // redirect user after the login
      }

      // Reset from after the from is submit
      setLoinForm_data({
        email: "",
        password: ""
      });

    } catch (error) {
      console.log(error.response?.data || error.massage);
      console.log("login failed ", error);
    }
    // Your login logic here
    console.log("Login Submitted");
  };


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="space-y-4 mb-6">
          <Continue_with />
        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-[1px] bg-gray-300"></div>
          <span className="text-sm text-gray-400">OR</span>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* LOGIN FORM */}
        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              value={loinForm_data.email}
              onChange={handleInput}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-black"
                value={loinForm_data.password}
                onChange={handleInput}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* FORGOT PASSWORD */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-black font-medium hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Login
          </button>
        </form>

        {/* SIGNUP */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-black font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login_page;