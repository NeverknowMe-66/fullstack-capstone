const express = require("express");
const router = express.Router();

const {
  login,
  refreshToken
} = require("../controllers/authController");

router.post("/login", login);
router.get("/refresh", refreshToken);

module.exports = router;