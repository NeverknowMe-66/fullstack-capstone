import axios from "axios";

const API = "http://localhost:5000/api";

/* ========================
   ITEMS (pagination + search)
======================== */
export const getItems = (token, page = 1, search = "") =>
  axios.get(`${API}/items`, {
    params: { page, search },
    headers: { Authorization: `Bearer ${token}` },
  });

/* ========================
   CREATE ITEM
======================== */
export const createItem = (data, token) =>
  axios.post(`${API}/items`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

/* ========================
   UPLOAD FILE
======================== */
export const uploadFile = (file, token) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${API}/upload`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

/* ========================
   DASHBOARD STATS
======================== */
export const getStats = (token) =>
  axios.get(`${API}/dashboard/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });