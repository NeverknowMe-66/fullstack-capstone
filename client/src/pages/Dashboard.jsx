import { useEffect, useState } from "react";
import { getStats } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
  const token = useAuthStore((s) => s.accessToken);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await getStats(token);
      setStats(res.data);
    };

    load();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <div style={card}>Total Items: {stats?.totalItems}</div>
        <div style={card}>Active Users: 12</div>
        <div style={card}>New This Month: 5</div>
      </div>
    </div>
  );
}

const card = {
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  flex: 1,
};