import React, { createContext, useState, useEffect } from "react";
import { getCurrentUser, loginUser, logoutUser, registerUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    async function fetchUser() {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    }
    fetchUser();
  }, []);

  const login = async (username, password) => {
    const res = await loginUser(username, password);
    if (res.success) setUser(res.user);
    return res;
  };

  const logout = async () => {
    const res = await logoutUser();
    if (res.success) setUser(null);
    return res;
  };

  const register = async (username, password, role = "user") => {
    const res = await registerUser(username, password, role);
    return res;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
