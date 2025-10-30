import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginForm from "./components/Auth/LoginForm";
import SignupForm from "./components/Auth/SignupForm";
import AdminDashboard from "./components/Admin/Dashboard";
import UsersTable from "./components/Admin/UsersTable";
import StoresList from "./components/User/StoresList";
import OwnerDashboard from "./components/Owner/Dashboard";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="admin"><UsersTable /></ProtectedRoute>}/>
          <Route path="/stores" element={<ProtectedRoute role="user"><StoresList /></ProtectedRoute>} />
          <Route path="/owner" element={<ProtectedRoute role="owner"><OwnerDashboard /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

function Header() {
  const { user, logout } = useAuth();
  return (
    <header style={{ display: "flex", gap: 10, marginBottom: 20 }}>
      <Link to="/">Home</Link>
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/signup">Signup</Link>}
      {user && <button onClick={logout}>Logout</button>}
    </header>
  );
}

function Home() {
  return <div><h2>Welcome — Store Ratings App</h2><p>Use the navigation to login or sign up.</p></div>;
}

// ProtectedRoute for role-based access
function ProtectedRoute({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

export default App;
