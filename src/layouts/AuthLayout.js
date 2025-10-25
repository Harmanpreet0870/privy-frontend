import { Outlet, useLocation } from "react-router-dom";
import Logo from "../assets/LOGO.jpg";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthLayout() {
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Determine if we're on signup page based on URL
  const isSignup = location.pathname === "/signup";

  const transition = { type: "spring", stiffness: 60, damping: 20 };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        background: isSignup 
          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          pointerEvents: "none",
        }
      }}
    >
      {/* Logo Panel */}
      <motion.div
        style={{
          width: isMobile ? "100%" : "50%",
          height: isMobile ? "30%" : "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: isMobile ? "1rem 0" : "2rem",
          zIndex: 2,
        }}
        animate={
          isMobile
            ? {}
            : isSignup
            ? { x: "100%" }
            : { x: 0 }
        }
        transition={transition}
      >
        <motion.div
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px)",
            borderRadius: "30px",
            padding: isMobile ? "2rem" : "3rem",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
            width: "100%",
            maxWidth: isMobile ? "90%" : "600px",
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Stack alignItems="center" spacing={3}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Box
                sx={{
                  width: isMobile ? "120px" : "200px",
                  height: isMobile ? "120px" : "200px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                  border: "3px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                <img 
                  src={Logo} 
                  alt="Logo" 
                  style={{ 
                    width: "100%", 
                    height: "100%",
                    objectFit: "cover"
                  }} 
                />
              </Box>
            </motion.div>
            {!isMobile && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    color: "#ffffff",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    textAlign: "center",
                    textShadow: "0 2px 10px rgba(0,0,0,0.2)",
                    letterSpacing: "-0.5px",
                  }}
                >
                  Welcome to Exclusive
                </Typography>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    color: "rgba(255, 255, 255, 0.9)", 
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 400,
                    textAlign: "center",
                    mt: 1,
                    textShadow: "0 2px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  and Private Chat-App
                </Typography>
              </motion.div>
            )}
          </Stack>
        </motion.div>
      </motion.div>

      {/* Form Panel */}
      <motion.div
        style={{
          width: isMobile ? "100%" : "50%",
          height: isMobile ? "70%" : "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden", // <-- Change this line
          padding: "1rem",
          zIndex: 1,
        }}
        animate={
          isMobile
            ? {}
            : isSignup
            ? { x: "-100%" }
            : { x: 0 }
        }
        transition={transition}
      >
        <motion.div
          style={{
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            borderRadius: "30px",
            padding: isMobile ? "2rem 1.5rem" : "3rem 2rem",
            width: "100%",
            maxWidth: "500px",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: isSignup ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignup ? -50 : 50 }}
              transition={{ duration: 0.3 }}
              style={{ width: "100%" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Floating decorative elements */}
      {!isMobile && (
        <>
          <motion.div
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)",
              top: "-150px",
              right: "-150px",
              pointerEvents: "none",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            style={{
              position: "absolute",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
              bottom: "-100px",
              left: "-100px",
              pointerEvents: "none",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </>
      )}
    </Box>
  );
}