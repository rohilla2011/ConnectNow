import React from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav style={{ background: "rgba(0,0,0,0.92)", position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}>
      <div className="h-16 flex items-center justify-between px-6 mx-auto" style={{ maxWidth: "1280px" }}>
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center overflow-hidden"
            style={{ width: "40px", height: "40px", background: "#fff", borderRadius: "50%" }}
          >
            <img src={logo} alt="ConnectNow logo" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          </div>
          <span className="text-white font-bold text-xl">
            Connect<span style={{ color: "#60a5fa" }}>Now</span>
          </span>
        </div>

        {/* Tech badges */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-gray-400 text-sm mr-1">Built with</span>
          {[
            { label: "React", color: "#2563eb" },
            { label: "Firebase", color: "#ea580c" },
            { label: "WebRTC", color: "#7c3aed" },
          ].map((b) => (
            <span
              key={b.label}
              className="text-white text-xs font-semibold px-2 py-1 rounded-full"
              style={{ background: b.color }}
            >
              {b.label}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
