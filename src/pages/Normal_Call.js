import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, Box, IconButton, Stack } from "@mui/material";
import { Mic, MicOff, PhoneOff, Expand, Minimize2 } from "lucide-react";
import { socket } from "../socket";

function AudioCallDialog({ open, onClose, currentUser, targetUser }) {
  const [micOn, setMicOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [localStream, setLocalStream] = useState(null);

  useEffect(() => {
    if (!open) return;

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => setLocalStream(stream))
      .catch((err) => console.error("Mic access error:", err));

    socket.on("call-ended", () => {
      stopMic();
      onClose();
      alert("Call ended");
    });

    return () => {
      socket.off("call-ended");
      stopMic();
    };
  }, [open]);

  const stopMic = () => {
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
      setLocalStream(null);
    }
  };

  const toggleMic = () => {
    setMicOn((prev) => !prev);
    localStream?.getAudioTracks().forEach((t) => (t.enabled = !micOn));
  };

  const handleEndCall = () => {
    socket.emit("end-call", { toUserId: targetUser?._id });
    stopMic();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleEndCall} fullWidth maxWidth={fullscreen ? false : "sm"} PaperProps={{
      sx: {
        borderRadius: fullscreen ? 0 : "20px",
        bgcolor: "#101820",
        color: "white",
        width: fullscreen ? "95vw" : undefined,
        height: fullscreen ? "35vh" : undefined,
        margin: fullscreen ? "auto" : undefined,
        top: fullscreen ? "5vh" : undefined,
        left: fullscreen ? "2.5vw" : undefined,
      },
    }}>
      <DialogContent sx={{ p: 2, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 3 }}>
        <Box sx={{ textAlign: "center" }}>
          <h2>Calling...</h2>
          <p>Connected to {targetUser?.username || "Unknown"}</p>
        </Box>

        <Stack direction="row" spacing={3} justifyContent="center">
          <IconButton onClick={toggleMic} sx={{ color: "white" }}>{micOn ? <Mic size={26} /> : <MicOff size={26} />}</IconButton>
          <IconButton sx={{ color: "red" }} onClick={handleEndCall}><PhoneOff size={28} /></IconButton>
          <IconButton sx={{ color: "white" }} onClick={() => setFullscreen((prev) => !prev)}>{fullscreen ? <Minimize2 size={26} /> : <Expand size={26} />}</IconButton>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

export default AudioCallDialog;
