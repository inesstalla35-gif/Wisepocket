const express = require("express");
const router = express.Router();
const { createOrUpdateProfile } = require("../controllers/profileController");
const protect = require("../middleware/authMiddleware");

router.post("/profile", protect, createOrUpdateProfile);

module.exports = router;
