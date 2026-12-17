
const express = require("express");
const cors = require("cors");

const app = express();

const { protect } = require("./middleware/authMiddleware");
const { admin } = require("./middleware/adminMiddleware");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://voltara-pink.vercel.app"
    ]
}));

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Test API route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "E-Commerce API is running successfully!"
    });
});

// Protected Test Route
app.get("/api/auth/profile", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You accessed a protected route successfully!",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

// Admin Only Test Route
app.get("/api/admin/dashboard", protect, admin, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Admin Dashboard!",
        admin: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

module.exports = app;
