// File: src/services/api.js
import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common error scenarios
    if (error.response?.status === 401) {
      // Clear stored auth data on unauthorized
      localStorage.removeItem("token");
      localStorage.removeItem("candidateId");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// API functions
export const candidateAPI = {
  // Register new candidate
  register: async (userData) => {
    try {
      const response = await api.post("/api/v1/register", {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,
        phoneNumber: userData.phoneNumber, // Note: backend expects 'phoneNumber'
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  },

  // Login candidate
  login: async (credentials) => {
    try {
      const response = await api.post("/api/v1/login", {
        email: credentials.email,
        password: credentials.password,
      });
      console.log("Login API response:", response);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    }
  },
};

export default api;
