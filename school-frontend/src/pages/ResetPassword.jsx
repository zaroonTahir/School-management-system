import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("❌ Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `http://localhost:4000/api/auth/reset-password/${token}`,
        { password }
      );
      toast.success(res.data.message || "✅ Password reset successful!");
      setTimeout(() => navigate("/"), 2500);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "❌ Error resetting password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div
        className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-300"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/40 backdrop-blur-sm" />

        <form
          onSubmit={handleSubmit}
          className="relative z-10 bg-white/70 shadow-2xl p-8 rounded-2xl w-96 border border-gray-200 backdrop-blur-md"
        >
          <h2 className="text-3xl font-semibold mb-3 text-center text-blue-600">
            Reset Password 🔐
          </h2>
          <p className="text-center text-gray-600 mb-6 text-sm">
            Enter your new password to regain access
          </p>

          <div className="space-y-5">
            {/* New Password Field */}
            <div className="relative">
              <label className="block text-gray-700 font-medium mb-1">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-blue-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Confirm Password Field */}
            <div className="relative">
              <label className="block text-gray-700 font-medium mb-1">
                Confirm Password
              </label>
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-blue-500"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Submit Button with Spinner */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition duration-200 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Resetting...
                </>
              ) : (
                "Reset Password"
              )}
            </button>
          </div>

          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-blue-500 hover:underline text-sm"
            >
              ← Back to Login
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
