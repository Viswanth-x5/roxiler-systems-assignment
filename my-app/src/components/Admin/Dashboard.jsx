import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (error) {
        console.error("❌ Failed to fetch stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Admin Dashboard</h2>
      <p><strong>Total Users:</strong> {stats.totalUsers}</p>
      <p><strong>Total Stores:</strong> {stats.totalStores}</p>
      <p><strong>Total Ratings:</strong> {stats.totalRatings}</p>
      <Link to="/admin/users">View All Users</Link>
    </div>
  );
}
