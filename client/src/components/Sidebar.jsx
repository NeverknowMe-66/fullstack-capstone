import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Sidebar() {
  const user = useAuthStore((s) => s.user);

  return (
    <div style={{ width: "250px", minHeight: "100vh", background: "#f4f4f4" }}>
      <h3 style={{ padding: "10px" }}>Dashboard</h3>

      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>

          <li><Link to="/">Home</Link></li>
          <li><Link to="/items">Items</Link></li>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/analytics">Analytics</Link></li>
          <li><Link to="/users">Users</Link></li>

          {/* ADMIN ONLY SECTION */}
          {user?.role === "admin" && (
            <li>
              <Link to="/admin">Admin Panel</Link>
            </li>
          )}

        </ul>
      </nav>
    </div>
  );
}