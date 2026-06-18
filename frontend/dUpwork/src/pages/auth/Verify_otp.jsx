import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { UseAuth } from "../../context/AuthContext";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, setIsAuthenticated } = UseAuth();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  // 90 seconds = 1.5 minutes
  const [timer, setTimer] = useState(90);

  useEffect(() => {
    if (!email) {
      navigate("/signup");
    }
  }, [email, navigate]);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = () => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

const verifyOTP = async (e) => {
  e.preventDefault();

  const trimmedOTP = otp.trim();

  if (!trimmedOTP) {
    setErrorMsg("OTP is required.");
    return;
  }

  if (trimmedOTP.length !== 6) {
    setErrorMsg("OTP must be 6 digits.");
    return;
  }

  try {
    setLoading(true);
    setErrorMsg("");

    const { data } = await axiosInstance.post("/verify-otp", {
      email: email.toLowerCase().trim(),
      otp: trimmedOTP,
    });

    if (!data.success) {
      throw new Error(data.message);
    }

    // Save token
    localStorage.setItem("accessToken", data.token);

    // Update global auth state
    setUser(data.user);
    setIsAuthenticated(true);

    // Redirect
    navigate("/", { replace: true });

  } catch (err) {
    const message =
      err.response?.data?.message ||
      err.message ||
      "OTP verification failed.";

    setErrorMsg(message);

    if (err.response?.data?.redirectToSignup) {
      setTimeout(() => {
        navigate("/signup", { replace: true });
      }, 2000);
    }
  } finally {
    setLoading(false);
  }
};

  const resendOTP = async () => {
    try {
      setResendLoading(true);
      setErrorMsg("");

      await axiosInstance.post("/resend-otp", {
        email,
      });

      setTimer(90);

      alert("New OTP sent successfully");
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ||
        "Failed to resend OTP"
      );
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">
              Verify Email
            </h1>

            <p className="text-slate-400 mt-3">
              Enter the 6-digit OTP sent to
            </p>

            <p className="text-blue-400 font-medium break-all mt-1">
              {email}
            </p>
          </div>

          <form
            onSubmit={verifyOTP}
            className="space-y-5"
          >
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(
                  e.target.value
                    .replace(/\D/g, "")
                )
              }
              placeholder="Enter OTP"
              className="
                w-full
                bg-slate-800
                border
                border-slate-700
                rounded-xl
                px-4
                py-3
                text-white
                text-center
                text-2xl
                tracking-[0.5em]
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
              "
            />

            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <p className="text-red-400 text-sm">
                  {errorMsg}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                disabled:bg-blue-400
                disabled:cursor-not-allowed
                text-white
                font-semibold
                py-3
                rounded-xl
                transition
              "
            >
              {loading
                ? "Verifying..."
                : "Verify OTP"}
            </button>
          </form>

          <div className="mt-6 text-center">

            {timer > 0 ? (
              <div>
                <p className="text-slate-400 text-sm">
                  Resend OTP available in
                </p>

                <p className="text-amber-400 font-bold text-lg mt-1">
                  {formatTime()}
                </p>
              </div>
            ) : (
              <button
                onClick={resendOTP}
                disabled={resendLoading}
                className="
                  text-blue-400
                  hover:text-blue-300
                  font-semibold
                  transition
                  disabled:opacity-50
                "
              >
                {resendLoading
                  ? "Sending..."
                  : "Resend OTP"}
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default VerifyOTP;