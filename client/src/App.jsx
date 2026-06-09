import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));

    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => setItems(data));

    fetch("http://localhost:5000/files")
      .then((res) => res.json())
      .then((data) => setFiles(data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📊 Fullstack Capstone Dashboard</h1>

      <h2>👤 Users</h2>
      {users.map((u) => (
        <div key={u.id}>{JSON.stringify(u)}</div>
      ))}

      <h2>📦 Items</h2>
      {items.map((i) => (
        <div key={i.id}>{JSON.stringify(i)}</div>
      ))}

      <h2>📁 Files</h2>
      {files.map((f) => (
        <div key={f.id}>{JSON.stringify(f)}</div>
      ))}
    </div>
  );
}

export default App;