import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgetPassword from "../pages/auth/ForgetPassword";
import ResetPassword from "../pages/auth/Resetpassword";
import DashboardLayout from "../layouts/index";
import GeneralApp from "../pages/GeneralApp";
import Settings from "../pages/Settings";
import ChatApp from "../components/Conversation/Chat_App";

export default function Router() {
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("userInfo") || "null");

  return (
    <Routes>
      {/* Auth routes inside AuthLayout */}
      <Route path="/" element={<AuthLayout />}>
        <Route index element={user ? <Navigate to="/app" /> : <Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Dashboard routes inside DashboardLayout */}
      <Route 
        path="/app" 
        element={user ? <DashboardLayout /> : <Navigate to="/login" />}
      >
        <Route index element={<GeneralApp />} />
        <Route path="chat" element={<ChatApp user={user} />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}