// auth.js
import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = "token";

export function isSuperAdmin() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return false;

    const payload = jwtDecode(token);
    if (typeof payload?.exp === "number") {
      const now = Math.floor(Date.now() / 1000);
      if (payload.exp <= now) return false;
    }
    console.log("Decoded token payload:", payload);
    return payload?.sub === "admin";
  } catch {
    return false;
  }
}

export function isCandidate() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return false;

    const payload = jwtDecode(token);
    return payload?.candidateId != null;
  } catch {
    return false;
  }
}
