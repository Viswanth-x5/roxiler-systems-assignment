import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/Auth/LoginForm";
import SignupForm from "./components/Auth/SignupForm";
import AdminDashboard from "./components/Admin/Dashboard";
import UsersTable from "./components/Admin/UsersTable";
import StoresList from "./components/User/StoresList";
import OwnerDashboard from "./components/Owner/Dashboard";
import { useAuth } from "./context/AuthContext";

export default function AppRoutes() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {user.role === "admin" && (
        <>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UsersTable />} />
        </>
      )}
      {user.role === "user" && <Route path="/user/stores" element={<StoresList />} />}
      {user.role === "owner" && <Route path="/owner" element={<OwnerDashboard />} />}
      <Route path="*" element={<Navigate to={`/${user.role}`} />} />
    </Routes>
  );
}
