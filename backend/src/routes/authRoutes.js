
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getAllCustomers
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Get all customers (Admin only)
router.get("/customers", protect, admin, getAllCustomers);

module.exports = router;
