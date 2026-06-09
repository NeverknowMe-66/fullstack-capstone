export default function Topbar() {
  return (
    <div style={{
      height: "60px",
      borderBottom: "1px solid #ddd",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 20px"
    }}>
      <h4>Capstone App</h4>
      <button>Logout</button>
    </div>
  );
}