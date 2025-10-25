import React, { useState } from "react";

import { Box, TextField, IconButton, ClickAwayListener, useTheme } from "@mui/material";

import SendIcon from "@mui/icons-material/Send";

import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";

import Picker from "emoji-picker-react";



const Footer = ({ onSend, disabled }) => {

  const theme = useTheme();

  const [text, setText] = useState("");

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);



  const handleSend = () => {

    if (!text.trim()) return;

    onSend(text);

    setText("");

  };



  const handleEmojiClick = (emojiData) => {

    setText((prev) => prev + emojiData.emoji);

  };



  return (

    <Box

      sx={{

        position: "relative",

        backdropFilter: "blur(10px)",

        background:

          theme.palette.mode === "dark"

            ? "linear-gradient(180deg, rgba(30, 30, 30, 0.95) 0%, rgba(20, 20, 20, 0.98) 100%)"

            : "linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(250, 250, 250, 0.98) 100%)",

        borderTop: `1px solid ${

          theme.palette.mode === "dark"

            ? "rgba(255, 255, 255, 0.08)"

            : "rgba(0, 0, 0, 0.08)"

        }`,

        boxShadow:

          theme.palette.mode === "dark"

            ? "0 -4px 20px rgba(0, 0, 0, 0.3)"

            : "0 -4px 20px rgba(0, 0, 0, 0.05)",

      }}

    >

      <Box

        sx={{

          display: "flex",

          alignItems: "center",

          gap: 1.5,

          p: 2,

          maxWidth: "100%",

        }}

      >

        {/* Text Input */}

        <TextField

          fullWidth

          placeholder="Type a message..."

          value={text}

          onChange={(e) => setText(e.target.value)}

          onKeyDown={(e) => e.key === "Enter" && handleSend()}

          disabled={disabled}

          sx={{

            "& .MuiOutlinedInput-root": {

              borderRadius: "24px",

              backgroundColor:

                theme.palette.mode === "dark"

                  ? "rgba(255, 255, 255, 0.05)"

                  : "rgba(0, 0, 0, 0.03)",

              transition: "all 0.3s ease",

              "&:hover": {

                backgroundColor:

                  theme.palette.mode === "dark"

                    ? "rgba(255, 255, 255, 0.08)"

                    : "rgba(0, 0, 0, 0.05)",

              },

              "&.Mui-focused": {

                backgroundColor:

                  theme.palette.mode === "dark"

                    ? "rgba(255, 255, 255, 0.1)"

                    : "rgba(0, 0, 0, 0.06)",

                boxShadow:

                  theme.palette.mode === "dark"

                    ? "0 0 0 2px rgba(144, 202, 249, 0.2)"

                    : "0 0 0 2px rgba(25, 118, 210, 0.1)",

              },

              "& fieldset": {

                borderColor:

                  theme.palette.mode === "dark"

                    ? "rgba(255, 255, 255, 0.1)"

                    : "rgba(0, 0, 0, 0.1)",

                transition: "border-color 0.3s ease",

              },

              "&:hover fieldset": {

                borderColor:

                  theme.palette.mode === "dark"

                    ? "rgba(255, 255, 255, 0.2)"

                    : "rgba(0, 0, 0, 0.2)",

              },

              "&.Mui-focused fieldset": {

                borderColor: theme.palette.primary.main,

                borderWidth: "2px",

              },

            },

          }}

        />



        {/* Emoji Picker Button */}

        <Box sx={{ position: "relative" }}>

          <IconButton

            onClick={() => setShowEmojiPicker((prev) => !prev)}

            disabled={disabled}

            sx={{

              backgroundColor:

                theme.palette.mode === "dark"

                  ? "rgba(255, 255, 255, 0.05)"

                  : "rgba(0, 0, 0, 0.03)",

              transition: "all 0.3s ease",

              "&:hover": {

                backgroundColor:

                  theme.palette.mode === "dark"

                    ? "rgba(255, 255, 255, 0.1)"

                    : "rgba(0, 0, 0, 0.08)",

                transform: "scale(1.05)",

              },

              "&:active": {

                transform: "scale(0.95)",

              },

            }}

          >

            <EmojiEmotionsIcon />

          </IconButton>



          {/* Emoji Picker Popup */}

          {showEmojiPicker && (

            <ClickAwayListener onClickAway={() => setShowEmojiPicker(false)}>

              <Box

                sx={{

                  position: "absolute",

                  bottom: "60px",

                  right: 0,

                  zIndex: 1000,

                  boxShadow:

                    theme.palette.mode === "dark"

                      ? "0 8px 32px rgba(0, 0, 0, 0.5)"

                      : "0 8px 32px rgba(0, 0, 0, 0.15)",

                  borderRadius: 3,

                  overflow: "hidden",

                  border: `1px solid ${

                    theme.palette.mode === "dark"

                      ? "rgba(255, 255, 255, 0.1)"

                      : "rgba(0, 0, 0, 0.1)"

                  }`,

                  animation: "slideUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",

                  "@keyframes slideUp": {

                    "0%": {

                      opacity: 0,

                      transform: "translateY(20px) scale(0.95)",

                    },

                    "100%": {

                      opacity: 1,

                      transform: "translateY(0) scale(1)",

                    },

                  },

                  "& .emoji-picker-react": {

                    backgroundColor:

                      theme.palette.mode === "dark"

                        ? theme.palette.background.paper

                        : "#fff",

                    color: theme.palette.text.primary,

                  },

                  "& .emoji-categories": {

                    backgroundColor:

                      theme.palette.mode === "dark"

                        ? theme.palette.background.default

                        : "#f0f0f0",

                  },

                  "& .emoji-search": {

                    backgroundColor:

                      theme.palette.mode === "dark"

                        ? theme.palette.background.paper

                        : "#fff",

                    color: theme.palette.text.primary,

                  },

                }}

              >

                <Picker onEmojiClick={handleEmojiClick} />

              </Box>

            </ClickAwayListener>

          )}

        </Box>



        {/* Send Button */}

        <IconButton

          onClick={handleSend}

          disabled={disabled}

          sx={{

            backgroundColor: text.trim()

              ? theme.palette.primary.main

              : theme.palette.mode === "dark"

              ? "rgba(255, 255, 255, 0.05)"

              : "rgba(0, 0, 0, 0.03)",

            color: text.trim() ? "#fff" : theme.palette.text.secondary,

            transition: "all 0.3s ease",

            "&:hover": {

              backgroundColor: text.trim()

                ? theme.palette.primary.dark

                : theme.palette.mode === "dark"

                ? "rgba(255, 255, 255, 0.1)"

                : "rgba(0, 0, 0, 0.08)",

              transform: text.trim() ? "scale(1.05)" : "scale(1.02)",

            },

            "&:active": {

              transform: "scale(0.95)",

            },

            "&.Mui-disabled": {

              backgroundColor:

                theme.palette.mode === "dark"

                  ? "rgba(255, 255, 255, 0.03)"

                  : "rgba(0, 0, 0, 0.02)",

              color: theme.palette.action.disabled,

            },

          }}

        >

          <SendIcon />

        </IconButton>

      </Box>

    </Box>

  );

};



export default Footer;