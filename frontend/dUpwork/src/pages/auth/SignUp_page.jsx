import '../../styles/signup.css';
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useState } from 'react';
import axiosInstance from '../../api/axios';
import Continue_with from '../../components/auth/Continue_with';
import { useNavigate } from 'react-router-dom';


const SignUp_page = () => {
  const [signUpform_data, setSignUpform_data] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();

  const [error_msg, setError_msg] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handle_change = (e) => {
    const { name, value } = e.target;
    const updatedData = {
      ...signUpform_data,
      [name]: value,
    };
    setSignUpform_data(updatedData);

    const { password, confirmPassword } = updatedData;

    // Password Regex Minimum 8 characters At least one capital letter At least one number

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError_msg(
        "Password must contain at least 8 characters, one capital letter and one number."
      );
      return;
    }
    setError_msg("");

    // check password and confirm password is same or not.

    if (confirmPassword && password !== confirmPassword) {
      setError_msg("Passwords do not match.");
      return;
    }
  }

  const signup_form_submit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(signUpform_data.password)) {
      setError_msg(
        "Password must contain at least 8 characters, one capital letter and one number."
      );
      return;
    }

    if (
      signUpform_data.password !==
      signUpform_data.confirmPassword
    ) {
      setError_msg("Passwords do not match.");
      return;
    }

    const userEmail = signUpform_data.email;

    try {
      setLoading(true);
      setError_msg("");

      const result = await axiosInstance.post(
        "/signup",
        signUpform_data
      );

      if (result.data.success) {
        setSignUpform_data({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        navigate(
          "/signup/new-account1223/otp/verify/verify-otp",
          {
            state: {
              email: userEmail,
            },
          }
        );
      }
    } catch (err) {
      setError_msg(
        err.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="w-full px-5">
      <div className="signUp_page">
        <form className="signUp_form" onSubmit={signup_form_submit}>

          <h3>Create Account</h3>

          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            name="fullName"
            id="fullName"
            placeholder="Enter your full name"
            value={signUpform_data.fullName}
            onChange={handle_change}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            value={signUpform_data.email}
            onChange={handle_change}
            required
          />

          <label htmlFor="password">Password</label>
          <div className="password_box">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Enter password"
              value={signUpform_data.password}
              onChange={handle_change}
              required
            />

            <span
              className="eye_icon"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>


          <label htmlFor="confirmPassword">Confirm Password</label>
          <div className="password_box">
            <input
              type={
                showConfirmPassword ? "text" : "password"
              }
              name="confirmPassword"
              id="confirmPassword"
              placeholder="Confirm password"
              value={signUpform_data.confirmPassword}
              onChange={handle_change}
              required
            />

            <span
              className="eye_icon"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <FiEyeOff />
              ) : (
                <FiEye />
              )}
            </span>
          </div>

          {/* Error Message */}

          {error_msg && (
            <p className="error-message">
              {error_msg}
            </p>
          )}

          <button
            type="submit"
            className="signup_btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Divider */}
          <div className="divider">
            <span>or continue with</span>
          </div>

          {/* Social Login */}
          <div className="continue-with">
            <Continue_with />
          </div>

        </form>
      </div>
    </div>
  )
}

export default SignUp_page;
