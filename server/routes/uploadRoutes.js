const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, upload.single("file"), (req, res) => {
  res.json({
    file: req.file,
    message: "Uploaded successfully",
  });
});

module.exports = router;