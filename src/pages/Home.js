import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaVideo, FaSignOutAlt, FaPlus, FaArrowRight, FaCopy, FaCheck } from "react-icons/fa";
import Navbar from "../components/Navbar";
import conf from "../assets/conf.jpg";

const generateRoomCode = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let parts = [];
  for (let i = 0; i < 3; i++) {
    let part = "";
    for (let j = 0; j < 4; j++) {
      part += chars[Math.floor(Math.random() * chars.length)];
    }
    parts.push(part);
  }
  return parts.join("-");
};

const Home = ({ setAuth }) => {
  const [roomCode, setRoomCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName") || "User";

  const joinRoom = (e) => {
    e.preventDefault();
    if (!roomCode.trim()) {
      setError("Please enter a room code.");
      return;
    }
    navigate(`/room/${roomCode.trim()}`);
  };

  const createRoom = () => {
    const code = generateRoomCode();
    setGeneratedCode(code);
    setCopied(false);
  };

  const enterGeneratedRoom = () => {
    if (generatedCode) navigate(`/room/${generatedCode}`);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode).catch(() => {
      // fallback for browsers that block clipboard
      const el = document.createElement("textarea");
      el.value = generatedCode;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    setAuth(false); // ← update parent state immediately
    navigate("/signin", { replace: true });
  };

  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Logout — top-20 clears fixed navbar */}
      <button
        onClick={handleLogout}
        className="fixed top-20 right-6 z-40 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all"
      >
        <FaSignOutAlt /> Logout
      </button>

      {/* Background */}
      <div className="absolute inset-0">
        <img src={conf} className="object-cover w-full h-full" alt="background" />
        <div className="absolute inset-0 bg-black" style={{ opacity: 0.88 }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-16">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Connect<span className="text-blue-400">Now</span>
          </h1>
          <p className="text-gray-300 mt-2 text-lg">
            Welcome back,{" "}
            <span className="text-blue-400 font-semibold">
              {userName.split(" ")[0]}
            </span>{" "}
            👋
          </p>
          <p className="text-gray-500 text-sm mt-1">By Vaibhav Rohilla</p>
        </div>

        <div className="w-full max-w-md" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Join Room */}
          <div className="bg-white bg-opacity-10 border border-white border-opacity-20 rounded-2xl p-6 shadow-xl">
            <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <FaVideo className="text-blue-400" /> Join a Room
            </h2>
            <form onSubmit={joinRoom} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="text"
                placeholder="Enter room code…"
                value={roomCode}
                onChange={(e) => {
                  setRoomCode(e.target.value);
                  setError("");
                }}
                className="w-full border text-white rounded-xl px-4 py-3 outline-none transition"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderColor: "rgba(255,255,255,0.3)",
                }}
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-all"
              >
                Join Room <FaArrowRight />
              </button>
            </form>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1" style={{ height: "1px", background: "rgba(255,255,255,0.2)" }} />
            <span className="text-gray-400 text-sm">or</span>
            <div className="flex-1" style={{ height: "1px", background: "rgba(255,255,255,0.2)" }} />
          </div>

          {/* Create Room */}
          <div className="bg-white bg-opacity-10 border border-white border-opacity-20 rounded-2xl p-6 shadow-xl">
            <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <FaPlus className="text-green-400" /> Create a Room
            </h2>

            {!generatedCode ? (
              <button
                onClick={createRoom}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-xl transition-all"
              >
                <FaPlus /> Generate Room Code
              </button>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div
                  className="flex items-center gap-2 rounded-xl px-4 py-3"
                  style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  <span
                    className="font-mono font-bold flex-1 text-lg"
                    style={{ color: "#93c5fd", letterSpacing: "0.1em" }}
                  >
                    {generatedCode}
                  </span>
                  <button
                    onClick={copyCode}
                    className="transition"
                    style={{ color: copied ? "#4ade80" : "#9ca3af" }}
                  >
                    {copied ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
                <p className="text-gray-400 text-xs text-center">
                  Share this code with others to join your room
                </p>
                <button
                  onClick={enterGeneratedRoom}
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-xl transition-all"
                >
                  Enter Room <FaArrowRight />
                </button>
                <button
                  onClick={createRoom}
                  className="w-full text-gray-400 hover:text-white text-sm transition"
                >
                  Generate another code
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
