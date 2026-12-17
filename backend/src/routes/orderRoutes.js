
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getAnalytics,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Customer places an order
router.post("/", protect, createOrder);

// Admin views all orders
router.get("/", protect, admin, getAllOrders);

// Get store analytics (Admin only)
router.get("/analytics", protect, admin, getAnalytics);


// Admin views one order
router.get("/:id", protect, admin, getOrderById);

// Admin updates order status
router.put("/:id/status", protect, admin, updateOrderStatus);

module.exports = router;
