import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LogoutButton from "../../LogoutButton";

function RegistrationApp() {
  return (
    <Routes>
      <Route index element={<Navigate to="register" replace />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="register" replace />} />
    </Routes>
  );
}

export default RegistrationApp;
