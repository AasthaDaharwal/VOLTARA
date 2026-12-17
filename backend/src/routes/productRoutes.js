const express = require("express");
const router = express.Router();

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Create Product (Admin Only)
router.post("/", protect, admin, createProduct);

// Get All Products
router.get("/", getAllProducts);

// Get Single Product by ID
router.get("/:id", getProductById);

// Update Product (Admin Only)
router.put("/:id", protect, admin, updateProduct);

// Delete Product (Admin Only)
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;