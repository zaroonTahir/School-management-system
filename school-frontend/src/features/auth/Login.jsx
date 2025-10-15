import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearError, clearSuccess } from "./authSlice";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader2, Eye, EyeOff } from "lucide-react"; // 👁️ Show/Hide + Spinner

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success, user } = useSelector((state) => state.auth); // ✅ include user

  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showCard, setShowCard] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ Password visibility toggle

  // Animate card on mount
  useEffect(() => {
    const timer = setTimeout(() => setShowCard(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Success redirect by user role
  useEffect(() => {
    if (success && user) {
      toast.success("Login successful 🎉");
      dispatch(clearSuccess());

      setTimeout(() => {
        if (user.role === "teacher") {
          navigate("/teacher");
        } else if (user.role === "student") {
          navigate("/student");
        } else {
          navigate("/"); // fallback
        }
      }, 1500);
    }
  }, [success, user, dispatch, navigate]);

  // Error toast
  useEffect(() => {
    if (error) {
      toast.error(error);
      const timer = setTimeout(() => dispatch(clearError()), 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  // Handle input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle login
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  // Handle forgot password
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotLoading(true);
    try {
      const res = await axios.post("http://localhost:4000/api/auth/forgot-password", {
        email: forgotEmail,
      });
      toast.success(res.data.message || "Password reset link sent 📧");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send email ❌");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div
        className="relative w-full min-h-screen flex items-center justify-center transition-all duration-500"
        style={{
          backgroundImage: darkMode
            ? "url('https://images.pexels.com/photos/5212331/pexels-photo-5212331.jpeg?auto=compress&cs=tinysrgb&w=1600')"
            : "url('https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className={`absolute inset-0 ${darkMode ? "bg-black/60" : "bg-white/40"}`} />

        {/* 🌗 Dark/Light Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-6 right-6 p-2 rounded-full shadow-md bg-white/30 dark:bg-gray-700/50 hover:scale-110 transition text-xl"
        >
          {darkMode ? "🌞" : "🌙"}
        </button>

        <div
          className={`relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl border backdrop-blur-md transition-all duration-700 transform ${
            showCard ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
          } ${darkMode ? "bg-gray-800/80 border-gray-700 text-white" : "bg-white/20 border-white/30 text-gray-900"}`}
        >
          <h2
            className={`text-3xl font-bold text-center mb-2 ${
              darkMode ? "text-white" : "text-blue-700"
            }`}
          >
            {forgotMode ? "Forgot Password 🔐" : "Welcome 👋"}
          </h2>
          <p
            className={`text-center mb-6 ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {forgotMode
              ? "Enter your email to receive a reset link"
              : "Sign in to continue"}
          </p>

          {/* === LOGIN FORM === */}
          {!forgotMode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <label className="block">
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className={`w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    darkMode
                      ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                      : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                  }`}
                />
              </label>

              {/* Password with Toggle 👁️ */}
              <div className="relative">
                <label className="block">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className={`w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10 ${
                    darkMode
                      ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                      : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[38px] text-gray-400 hover:text-blue-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Login Button with Spinner */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition duration-200 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setForgotMode(true)}
                  className="text-blue-400 hover:underline text-sm mt-2"
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          ) : (
            // === FORGOT PASSWORD FORM ===
            <form onSubmit={handleForgotSubmit} className="space-y-5">
              <label className="block">
                Email
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                  className={`w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    darkMode
                      ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                      : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                  }`}
                />
              </label>

              {/* Forgot Password Button */}
              <button
                type="submit"
                disabled={forgotLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition duration-200 disabled:opacity-70"
              >
                {forgotLoading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="text-gray-400 hover:underline text-sm mt-2"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}

          {!forgotMode && (
            <p
              className={`mt-4 text-center text-sm ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Don’t have an account?{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-blue-400 hover:underline font-medium"
              >
                Register
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  );
}
