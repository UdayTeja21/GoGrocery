const express = require("express");
const router = express.Router();
const User = require("../models/userModel"); // Ensure this path is correct

// Fetch all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({}, "username isAdmin"); // Don't return passwords for security
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error fetching users", error });
  }
});

module.exports = router;
