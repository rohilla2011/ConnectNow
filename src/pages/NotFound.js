import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
      <h1 className="text-8xl font-extrabold text-blue-400">404</h1>
      <p className="text-2xl font-bold mt-4">Page Not Found</p>
      <p className="text-gray-400 mt-2">This room or page doesn't exist.</p>
      <button
        onClick={() => navigate("/")}
        className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition"
      >
        Back to Home
      </button>
    </div>
  );
};

export default NotFound;
