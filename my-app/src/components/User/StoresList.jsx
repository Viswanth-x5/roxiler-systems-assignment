import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function StoresList() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await axiosInstance.get("/stores"); // ✅ backend route must exist
        setStores(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch stores:", err.response?.status, err.message);
      }
    };

    fetchStores();
  }, []);

  return (
    <div>
      <h2>Stores</h2>
      <ul>
        {stores.map((store) => (
          <li key={store.id}>
            {store.name} — Rating: {store.avgRating || "-"} — Your rating:{" "}
            {store.userRating || "-"}
          </li>
        ))}
      </ul>
    </div>
  );
}
