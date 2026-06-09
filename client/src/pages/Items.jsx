import { useEffect, useState } from "react";
import { getItems } from "../services/authService";
import { useAuthStore } from "../store/authStore";
import useDebounce from "../hooks/useDebounce";

export default function Items() {
  const token = useAuthStore((s) => s.accessToken);

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ debounce search
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const res = await getItems(token, page, debouncedSearch);

        setItems(res.data.items);
        setPages(res.data.pages);
      } catch (error) {
        console.error("Failed to load items:", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, page, debouncedSearch]);

  if (loading) return <p>Loading items...</p>;

  return (
    <div>
      <h2>Items</h2>

      {/* SEARCH */}
      <input
        placeholder="Search items..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        style={inputStyle}
      />

      {/* ITEMS */}
      {items.length === 0 ? (
        <p>No items found</p>
      ) : (
        items.map((item) => (
          <div key={item.id} style={card}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>

            <div style={{ marginTop: "10px" }}>
              <button style={btnEdit}>Edit</button>
              <button style={btnDelete}>Delete</button>
            </div>
          </div>
        ))
      )}

      {/* PAGINATION */}
      <div style={pagination}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span>
          Page {page} of {pages}
        </span>

        <button disabled={page === pages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

/* STYLES */
const card = {
  border: "1px solid #ddd",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
};

const inputStyle = {
  padding: "8px",
  width: "100%",
  marginBottom: "10px",
};

const btnEdit = {
  marginRight: "10px",
};

const btnDelete = {
  color: "red",
};

const pagination = {
  marginTop: "20px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};