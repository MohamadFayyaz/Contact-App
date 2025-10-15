import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { toast } from "react-toastify";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ⬅️ Tambahkan loading state

  // 🔹 Muat user dari localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("auth_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false); // selesai load
  }, []);

  // 🔹 Simpan user ke localStorage
  useEffect(() => {
    if (user) localStorage.setItem("auth_user", JSON.stringify(user));
    else localStorage.removeItem("auth_user");
  }, [user]);

  const register = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) throw new Error("Email sudah terdaftar!");

    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem("registered_users", JSON.stringify(users));
    setUser({ email });
    toast.success("Registrasi berhasil");
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const match = users.find((u) => u.email === email && u.password === password);
    if (!match) throw new Error("Email atau password salah!");
    setUser({ email });
    toast.success("Login berhasil");
  };

  const logout = () => {
    setUser(null);
    toast.info("Berhasil logout");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
