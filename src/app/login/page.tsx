"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Sparkles, LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState({ email: "", password: "" });
  const [processing, setProcessing] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setDisabled(!(user.email && user.password));
  }, [user]);

  const onLogin = async () => {
    try {
      setProcessing(true);
      const res = await axios.post("/api/users/login", user);
      toast.success(res.data.message);
      router.push("/profile");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Login failed");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-600 text-white">
      <Toaster position="top-right" />

      {/* Glass Card */}
      <div className="backdrop-blur-xl bg-white/15 dark:bg-black/30 border border-white/30 shadow-xl rounded-3xl p-8 w-full max-w-md transition-all">

        <div className="flex flex-col items-center mb-6">
          <div className="p-3 rounded-2xl bg-white/20 border border-white/30 shadow-md">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-bold mt-4 tracking-tight">Welcome Back</h1>
          <p className="text-sm opacity-80">Login to access your calendar dashboard</p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium opacity-80">Email</label>
          <div className="flex items-center gap-2 mt-1 bg-white/20 border border-white/40 rounded-xl p-3 backdrop-blur focus-within:ring-2 focus-within:ring-cyan-300">
            <Mail size={18} className="opacity-80" />
            <input
              type="email"
              className="bg-transparent w-full outline-none text-white placeholder-white/60"
              placeholder="Enter email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm font-medium opacity-80">Password</label>

          <div className="flex items-center gap-2 mt-1 bg-white/20 border border-white/40 rounded-xl p-3 backdrop-blur focus-within:ring-2 focus-within:ring-cyan-300">

            <LockKeyhole size={18} className="opacity-80" />

            <input
              type={showPassword ? "text" : "password"}
              className="bg-transparent w-full outline-none text-white placeholder-white/60"
              placeholder="Enter password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />

            {/* Eye Toggle */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-white/80 hover:text-white transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

          </div>
        </div>

        {/* Login Button */}
        <button
          onClick={onLogin}
          disabled={disabled || processing}
          className={`w-full py-3 rounded-xl font-semibold transition-all shadow-lg ${
            disabled || processing
              ? "bg-white/30 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-cyan-400 hover:scale-[1.02] active:scale-[0.98]"
          }`}
        >
          {processing ? "Processing..." : "Login"}
        </button>

        {/* Links */}
        <div className="text-center mt-4 space-y-2">
          <Link href="/forgetpassword" className="text-sm hover:underline opacity-90">
            Forgot password?
          </Link>
          <br />
          <Link href="/signup" className="text-sm hover:underline opacity-90">
            Don't have an account? Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
