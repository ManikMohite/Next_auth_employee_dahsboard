"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
const t = query.get("token");

    if (!t) {
      toast.error("Invalid or missing reset token");
    } else {
      setToken(t);
    }
  }, []);

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match ❌");
      return;
    }

    try {
      setLoading(true);

      // ✅ Send the correct field name required by backend
      await axios.post("/api/users/resetpassword", {
        token,
        newPassword: password,
      });

      toast.success("Password reset successfully ✅ Redirecting...");

      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (error: any) {
      toast.error(error.response?.data?.error || "Invalid or expired token");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-12 bg-gradient-to-br from-purple-400 to-indigo-500">
      <Toaster position="top-right" />

      <h1 className="text-3xl font-bold mb-6 text-white">
        {loading ? "Processing..." : "Reset Password"}
      </h1>

      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">

        <label className="block text-sm font-medium text-gray-700">New Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter new password"
          className="mt-1 mb-4 p-3 border rounded-lg w-full text-black"
        />

        <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          className="mt-1 mb-6 p-3 border rounded-lg w-full text-black"
        />

        <button
          disabled={loading}
          onClick={handleResetPassword}
          className={`w-full py-3 px-4 rounded-lg text-white font-semibold 
          bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 
          transition-all duration-300 ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {loading ? "Processing..." : "Reset Password"}
        </button>
      </div>
    </div>
  );
}
