//src/components/Owner/Dashboard
import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchStoreData = async () => {
      try {
        const res = await axiosInstance.get("/owner/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch owner dashboard:", err);
      }
    };
    fetchStoreData();
  }, []);

  return (
    <div>
      <h2>Owner Dashboard</h2>
      <ul>
        {data.map((store) => (
          <li key={store.id}>
            {store.name} — Rating: {store.avgRating || "-"}
          </li>
        ))}
      </ul>
    </div>
  );
}
