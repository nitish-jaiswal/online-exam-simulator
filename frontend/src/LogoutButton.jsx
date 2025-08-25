// LogoutButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const TOKEN_KEY = "token"; // change to "adminToken" if that's what you use

export default function LogoutButton({ redirectTo = "/welcome", onLoggedOut }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      // notify other tabs/windows
      window.dispatchEvent(new Event("admin-token-changed"));
      if (typeof onLoggedOut === "function") onLoggedOut();
    } finally {
      navigate(redirectTo, { replace: true });
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
}
