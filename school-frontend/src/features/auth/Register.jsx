import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearSuccess, clearError } from "./authSlice";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector((state) => state.auth);

  const [darkMode, setDarkMode] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  // Show card animation
  useEffect(() => {
    const timer = setTimeout(() => setShowCard(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Handle success
  useEffect(() => {
    if (success) {
      toast.success("Registration successful 🎉");
      dispatch(clearSuccess());
      setTimeout(() => navigate("/"), 1500);
    }
  }, [success, dispatch, navigate]);

  // Handle error
  useEffect(() => {
    if (error) {
      toast.error(error);
      const timer = setTimeout(() => dispatch(clearError()), 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser(formData));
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
        <div
          className={`absolute inset-0 ${
            darkMode ? "bg-black/60" : "bg-white/40"
          }`}
        />

        {/* 🌗 Dark / Light Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-6 right-6 p-2 rounded-full shadow-md bg-white/30 dark:bg-gray-700/50 hover:scale-110 transition text-xl"
        >
          {darkMode ? "🌞" : "🌙"}
        </button>

        {/* Registration Card */}
        <div
          className={`relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl border backdrop-blur-md transition-all duration-700 transform ${
            showCard
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-10"
          } ${
            darkMode
              ? "bg-gray-800/80 border-gray-700 text-white"
              : "bg-white/20 border-white/30 text-gray-900"
          }`}
        >
          <h2
            className={`text-3xl font-bold text-center mb-2 ${
              darkMode ? "text-white" : "text-purple-700"
            }`}
          >
            Create Account ✨
          </h2>
          <p
            className={`text-center mb-6 ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Sign up to get started
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                className={`block font-medium mb-1 ${
                  darkMode ? "text-gray-200" : "text-gray-800"
                }`}
              >
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  darkMode
                    ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                    : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                }`}
              />
            </div>

            {/* Email */}
            <div>
              <label
                className={`block font-medium mb-1 ${
                  darkMode ? "text-gray-200" : "text-gray-800"
                }`}
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  darkMode
                    ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                    : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                }`}
              />
            </div>

            {/* Password with Toggle 👁️ */}
            <div className="relative">
              <label
                className={`block font-medium mb-1 ${
                  darkMode ? "text-gray-200" : "text-gray-800"
                }`}
              >
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className={`w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  darkMode
                    ? "border-gray-600 bg-gray-700 text-white placeholder-gray-300"
                    : "border-gray-300 bg-white/70 text-gray-800 placeholder-gray-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-purple-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Role select */}
            <div>
              <label
                className={`block font-medium mb-1 ${
                  darkMode ? "text-gray-200" : "text-gray-800"
                }`}
              >
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  darkMode
                    ? "border-gray-600 bg-gray-700 text-white"
                    : "border-gray-300 bg-white/70 text-gray-800"
                }`}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            {/* Submit button with Spinner */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition duration-200 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Registering...
                </>
              ) : (
                "Register"
              )}
            </button>
          </form>

          <p
            className={`mt-4 text-center text-sm ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Already have an account?{" "}
            <button
              onClick={() => navigate("/")}
              className="text-purple-400 hover:underline font-medium"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </>
  );
}
