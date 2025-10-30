import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email");
    const name = localStorage.getItem("name");
    const id = localStorage.getItem("id");

    if (token && role) {
      setUser({ token, role, email, name, id });
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log("🔐 Backend response:", res.data);

      // 🧭 Adjust to match backend shape
      const { token, role, id, name } = res.data;

      const loggedInUser = { token, role, id, name, email };

      setUser(loggedInUser);

      // 💾 Persist in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("email", email);
      localStorage.setItem("name", name);
      localStorage.setItem("id", id);

      return loggedInUser;
    } catch (error) {
      console.error("❌ Login error (AuthContext):", error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
