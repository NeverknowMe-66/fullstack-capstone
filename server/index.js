require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- ROOT ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

/* ---------------- TEST DATABASE ROUTE ---------------- */
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* ---------------- START SERVER ---------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/items", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM items");
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/files", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM files");
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});