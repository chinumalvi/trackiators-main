const API_URL = "http://localhost:5000/api"; // Backend URL

// Register a new user
export async function registerUser(username, password, role = "user") {
  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST", // We send data
      headers: { "Content-Type": "application/json" }, // JSON format
      body: JSON.stringify({ username, password, role }), // Send user data
    });
    return await res.json(); // Convert response to JSON
  } catch (err) {
    console.error("registerUser error:", err);
    return { success: false, error: err.message };
  }
}

// Login an existing user
export async function loginUser(username, password) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include", // Important if backend uses cookies/session
    });
    return await res.json();
  } catch (err) {
    console.error("loginUser error:", err);
    return { success: false, error: err.message };
  }
}

// Logout the user
export async function logoutUser() {
  try {
    const res = await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    return await res.json();
  } catch (err) {
    console.error("logoutUser error:", err);
    return { success: false, error: err.message };
  }
}

// Get the current logged-in user
export async function getCurrentUser() {
  try {
    const res = await fetch(`${API_URL}/current-user`, {
      method: "GET",
      credentials: "include",
    });
    const data = await res.json();
    return data.user || null;
  } catch (err) {
    console.error("getCurrentUser error:", err);
    return null;
  }
}
