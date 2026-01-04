// src/services/api.js
import { jwtDecode } from "jwt-decode";

// Function to get JWT token from localStorage
const getJwtToken = () => {
  return localStorage.getItem('access');
};
  
// Function to get refresh token from localStorage
const getRefreshToken = () => {
  return localStorage.getItem('refresh');
};

// Function to log out user by clearing tokens
const logoutUser = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  window.location.href = "/login"; // Redirect to login page
};

// Function to decode and check token expiration
const isTokenExpired = (token) => {
  if (!token) return true; // No token means it's expired

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000; // Convert milliseconds to seconds
    return decoded.exp < currentTime; // Check if token is expired
  } catch (error) {
    console.error("Error decoding token:", error);
    return true; // If decoding fails, assume expired
  }
};

const token = localStorage.getItem("access");

if (token) {
  try {
    const decoded = jwtDecode(token);
    console.log("Decoded JWT:", decoded);
  } catch (error) {
    console.error("Invalid Token:", error);
  }
}
  

// Function to refresh the JWT token
const refreshToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) {
      console.warn("No refresh token available!");
      logoutUser(); // If no refresh token, log out the user
      return null;
  }

  try {
      const response = await fetch("http://127.0.0.1:8001/api/token/refresh/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh }),
      });

      if (!response.ok) {
          console.warn("Failed to refresh token. Logging out...");
          logoutUser();
          return null;
      }

      const data = await response.json();
      localStorage.setItem("access", data.access);
      return data.access;
  } catch (error) {
      console.error("Error refreshing token:", error);
      logoutUser();
      return null;
  }
};
  
  // Function to make API requests
  const apiFetch = async (url, options = {}) => {
    let token = getJwtToken();

    // Check if token is expired before making a request
    if (isTokenExpired(token)) {
        console.log("Access token expired. Attempting to refresh...");
        token = await refreshToken();
    }

    // If we still don't have a valid token, force logout
    if (!token) {
        logoutUser();
        return null;
    }

    // Set headers
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };
    headers["Authorization"] = `Bearer ${token}`;

    // Make the request
    const response = await fetch(url, { ...options, headers });

    // If the response is unauthorized, attempt to refresh and retry
    if (response.status === 401) {
        console.warn("Received 401. Trying to refresh token...");
        const newToken = await refreshToken();

        if (newToken) {
            headers["Authorization"] = `Bearer ${newToken}`;
            return await fetch(url, { ...options, headers });
        }
    }

    return response;
};
  
  export { apiFetch, getJwtToken, getRefreshToken };
  