import React, { useEffect, useState } from "react";
import { auth, provider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import { FaGoogle, FaVideo, FaUsers, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import conf from "../assets/conf.jpg";

function SignIn({ setAuth }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("userEmail")) navigate("/", { replace: true });
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, provider);
      localStorage.setItem("userEmail", result.user.email);
      localStorage.setItem("userName", result.user.displayName || "User");
      setAuth(true); // ← update parent state immediately so redirect works
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Sign-in error:", err);
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: <FaVideo />, label: "HD Video Calls" },
    { icon: <FaUsers />, label: "Group Rooms" },
    { icon: <FaShieldAlt />, label: "Secure & Private" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />

      {/* Background */}
      <div className="absolute inset-0">
        <img src={conf} className="object-cover w-full h-full" alt="background" />
        <div className="absolute inset-0 bg-black" style={{ opacity: 0.88 }} />
      </div>

      {/* Content — pt-16 clears the fixed navbar */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-16">
        {/* Hero Text */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Connect<span className="text-blue-400">Now</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mt-3">
            Real-Time Video Conferencing Platform
          </p>
          <p className="text-gray-500 text-sm mt-1">By Vaibhav Rohilla</p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-white bg-opacity-10 border border-white border-opacity-20 text-white text-sm px-4 py-2 rounded-full"
            >
              <span className="text-blue-400">{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>

        {/* Sign-In Card */}
        <div className="bg-white bg-opacity-10 border border-white border-opacity-20 rounded-2xl p-8 w-full max-w-sm shadow-2xl">
          <h2 className="text-white text-2xl font-bold text-center mb-2">Welcome Back</h2>
          <p className="text-gray-400 text-sm text-center mb-6">
            Sign in to create or join a video room
          </p>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-40 text-red-300 text-sm rounded-lg px-4 py-2 mb-4 text-center">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-800 font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md"
            style={{ opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}
          >
            <FaGoogle className="text-red-500" />
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          <p className="text-gray-500 text-xs text-center mt-4">
            No account needed — just sign in with Google
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
