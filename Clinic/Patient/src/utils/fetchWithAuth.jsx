// src/utils/fetchWithAuth.js
export const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 || response.status === 403) {
    console.warn("Unauthorized - redirecting to login");
    window.location.href = "/login";
    return [];
  }

  try {
    return await response.json();
  } catch (err) {
    console.error("Error parsing JSON:", err);
    return [];
  }
};
