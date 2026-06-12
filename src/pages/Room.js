import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const Room = () => {
  const { roomID } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!containerRef.current || initialized.current) return;
    initialized.current = true;

    const appID = parseInt(process.env.REACT_APP_ZEGO_APP_ID, 10);
    const serverSecret = process.env.REACT_APP_ZEGO_SERVER_SECRET;

    if (!appID || !serverSecret) {
      alert("Missing ZegoCloud credentials. Please fill in your .env file.");
      navigate("/");
      return;
    }

    const userName = localStorage.getItem("userName") || "User";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      Date.now().toString(),
      userName
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: containerRef.current,
      scenario: {
        mode: ZegoUIKitPrebuilt.GroupCall,
      },
      showScreenSharingButton: true,
      showPreJoinView: true,
      onLeaveRoom: () => navigate("/"),
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount only

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

export default Room;
