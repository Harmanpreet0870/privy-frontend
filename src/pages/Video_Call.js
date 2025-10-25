import React, { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, Box, IconButton, Stack } from "@mui/material";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Expand, Minimize2 } from "lucide-react";
import Peer from "simple-peer";
import { socket } from "../socket";

function VideoCallDialog({ open, onClose, currentUser, targetUser }) {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [callStarted, setCallStarted] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const peerRef = useRef(null);

  // Draggable
  const [pos, setPos] = useState({ x: 16, y: 16 });
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!open) return;

    // 1️⃣ Get user media
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        localStreamRef.current = stream;
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Media error:", err));

    // 2️⃣ Incoming call
    socket.on("incoming-call", ({ fromUser, signal }) => {
      if (peerRef.current) return; // already in call

      peerRef.current = new Peer({ initiator: false, trickle: false, stream: localStreamRef.current });

      peerRef.current.on("signal", (signalData) => {
        socket.emit("answer-call", { toUserId: fromUser._id, signalData });
      });

      peerRef.current.on("stream", (remoteStream) => {
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
      });

      peerRef.current.signal(signal);
      setCallStarted(true);
    });

    // 3️⃣ Call accepted
    socket.on("call-accepted", (signal) => {
      if (peerRef.current) peerRef.current.signal(signal);
    });

    // 4️⃣ Call ended
    socket.on("call-ended", () => {
      endCallCleanup();
      onClose();
      alert("Call ended");
    });

    return () => {
      socket.off("incoming-call");
      socket.off("call-accepted");
      socket.off("call-ended");
      endCallCleanup();
    };
  }, [open]);

  const startCall = () => {
    if (!localStreamRef.current) return;

    peerRef.current = new Peer({ initiator: true, trickle: false, stream: localStreamRef.current });

    peerRef.current.on("signal", (signalData) => {
      socket.emit("call-user", { toUserId: targetUser._id, fromUser: currentUser, signalData });
    });

    peerRef.current.on("stream", (remoteStream) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
    });

    setCallStarted(true);
  };

  const endCallCleanup = () => {
    if (peerRef.current) {
      peerRef.current.destroy();
      peerRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    setCallStarted(false);
  };

  const handleEndCall = () => {
    socket.emit("end-call", { toUserId: targetUser?._id });
    endCallCleanup();
    onClose();
  };

  const toggleMic = () => {
    setMicOn((prev) => !prev);
    localStreamRef.current?.getAudioTracks().forEach((t) => (t.enabled = !micOn));
  };

  const toggleVideo = () => {
    setVideoOn((prev) => !prev);
    localStreamRef.current?.getVideoTracks().forEach((t) => (t.enabled = !videoOn));
  };

  // Drag handlers
  const handleMouseDown = (e) => {
    dragging.current = true;
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };
  const handleMouseMove = (e) => dragging.current && setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
  const handleMouseUp = () => (dragging.current = false);

  useEffect(() => {
    if (fullscreen) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      setPos({ x: 16, y: 16 });
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [fullscreen]);

  return (
    <Dialog
      open={open}
      onClose={handleEndCall}
      fullWidth
      maxWidth={fullscreen ? false : "sm"}
      PaperProps={{
        sx: {
          borderRadius: fullscreen ? 0 : "20px",
          bgcolor: "#101820",
          color: "white",
          width: fullscreen ? "100vh" : undefined,
          height: fullscreen ? "100vh" : undefined,
          margin: fullscreen ? "0vh" : undefined,
          top: fullscreen ? "0vh" : undefined,
          left: fullscreen ? "0vw" : undefined,
        },
      }}
    >
      <DialogContent sx={{ p: 0, height: "100%", display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: 1, position: "relative", bgcolor: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video ref={remoteVideoRef} autoPlay playsInline style={{ width: "100%", height: "100%", objectFit: "cover", background: "black" }} />
          <Box onMouseDown={handleMouseDown} sx={{ position: "absolute", top: pos.y, left: pos.x, width: 160, height: 120, borderRadius: "10px", overflow: "hidden", bgcolor: "#222", border: "2px solid white", cursor: "move", zIndex: 10 }}>
            <video ref={localVideoRef} autoPlay playsInline muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Box>
        </Box>

        <Stack direction="row" justifyContent="center" alignItems="center" spacing={3} sx={{ py: 2, bgcolor: "#1E1E1E" }}>
          <IconButton onClick={toggleMic} sx={{ color: "white" }}>{micOn ? <Mic size={26} /> : <MicOff size={26} />}</IconButton>
          <IconButton onClick={toggleVideo} sx={{ color: "white" }}>{videoOn ? <Video size={26} /> : <VideoOff size={26} />}</IconButton>
          <IconButton sx={{ color: "red" }} onClick={handleEndCall}><PhoneOff size={28} /></IconButton>
          <IconButton sx={{ color: "white" }} onClick={() => setFullscreen((prev) => !prev)}>{fullscreen ? <Minimize2 size={26} /> : <Expand size={26} />}</IconButton>
          {!callStarted && <IconButton sx={{ color: "green" }} onClick={startCall}><Video size={26} /></IconButton>}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

export default VideoCallDialog;
