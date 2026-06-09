export default function Users() {
  const users = [
    { name: "John Doe", role: "admin" },
    { name: "Jane Smith", role: "user" },
  ];

  return (
    <div>
      <h2>User Management</h2>

      {users.map((u, i) => (
        <div key={i} style={card}>
          <p>{u.name}</p>
          <p>{u.role}</p>
          <button>Edit</button>
        </div>
      ))}
    </div>
  );
}

const card = {
  border: "1px solid #ddd",
  padding: "10px",
  marginBottom: "10px",
};