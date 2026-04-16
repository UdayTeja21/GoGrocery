



const express = require("express");
const router = express.Router();
const { adminSignup, adminLogin } = require("../controllers/adminController"); // Corrected import

// Admin Signup Route
router.post("/admin-signup", adminSignup);

// Admin Login Route
router.post("/admin-login", adminLogin);

module.exports = router;
