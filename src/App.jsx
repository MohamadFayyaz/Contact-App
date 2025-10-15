import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ContactsList from "./pages/ContactsList";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthProvider from "./contexts/AuthProvider";
import ContactsProvider from "./contexts/ContactsProvider";
import ContactForm from "./pages/ContactForm";
import ContactDetail from "./pages/ContactDetail";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
      <AuthProvider>
        <ContactsProvider>
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={<Navigate to="/contacts" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Halaman CRUD hanya bisa diakses setelah login */}
              <Route
                path="/contacts"
                element={
                  <ProtectedRoute>
                    <ContactsList />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/contacts/new"
                element={
                  <ProtectedRoute>
                    <ContactForm />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/contacts/edit/:id"
                element={
                  <ProtectedRoute>
                    <ContactForm />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/contacts/:id"
                element={
                  <ProtectedRoute>
                    <ContactDetail />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
            {/* <ToastContainer position="top-right" autoClose={2000} /> */}
          </Router>
        </ContactsProvider>
      </AuthProvider>
    </>
  );
}
