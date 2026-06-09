const express = require("express");
const router = express.Router();

const db = require("../config/db");
const protect = require("../middleware/authMiddleware");

router.get("/stats", protect, async (req, res) => {
  const [[items]] = await db.query(
    "SELECT COUNT(*) AS total FROM items WHERE user_id = ?",
    [req.user.id]
  );

  res.json({
    totalItems: items.total,
  });
});

module.exports = router;