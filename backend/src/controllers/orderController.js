
const Order = require("../models/Order");

// Create a new order
// POST /api/orders
// Private
const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      totalAmount,
      paymentMethod,
    } = req.body;

    if (
      !items ||
      items.length === 0 ||
      !shippingAddress ||
      !totalAmount
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order details.",
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      totalAmount,
      paymentMethod: paymentMethod || "COD",
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all orders
// GET /api/orders
// Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single order details
// GET /api/orders/:id
// Admin
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product", "name image");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update order status
// PUT /api/orders/:id/status
// Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    order.orderStatus = orderStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get store analytics
// GET /api/orders/analytics
// Admin
const getAnalytics = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("items.product", "name category");

    // Revenue includes only paid orders that are not cancelled
    const paidOrders = orders.filter(
      (order) =>
        order.paymentStatus === "Paid" &&
        order.orderStatus !== "Cancelled"
    );

    const totalRevenue = paidOrders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    const totalOrders = orders.length;

    const averageOrderValue =
      paidOrders.length > 0
        ? totalRevenue / paidOrders.length
        : 0;

    const monthlyRevenue = {};

    paidOrders.forEach((order) => {
      const date = new Date(order.createdAt);

      const month = date.toLocaleString("en-IN", {
        month: "short",
        year: "numeric",
      });

      monthlyRevenue[month] =
        (monthlyRevenue[month] || 0) + order.totalAmount;
    });

    const monthlySales = Object.entries(monthlyRevenue).map(
      ([month, revenue]) => ({
        month,
        revenue,
      })
    );

    const orderStatus = {
      Pending: 0,
      Processing: 0,
      Shipped: 0,
      Delivered: 0,
      Cancelled: 0,
    };

    orders.forEach((order) => {
      if (orderStatus[order.orderStatus] !== undefined) {
        orderStatus[order.orderStatus]++;
      }
    });

    const productSales = {};

    orders
      .filter((order) => order.orderStatus !== "Cancelled")
      .forEach((order) => {
        order.items.forEach((item) => {
          const productId = item.product?._id?.toString();

          if (!productId) return;

          if (!productSales[productId]) {
            productSales[productId] = {
              name: item.name,
              quantity: 0,
              revenue: 0,
            };
          }

          productSales[productId].quantity += item.quantity;
          productSales[productId].revenue +=
            item.price * item.quantity;
        });
      });

    const bestSellingProducts = Object.values(productSales)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    res.status(200).json({
      success: true,
      analytics: {
        totalRevenue,
        totalOrders,
        paidOrders: paidOrders.length,
        averageOrderValue,
        monthlySales,
        orderStatus,
        bestSellingProducts,
      },
    });
  } catch (error) {
    console.error("Analytics Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch analytics.",
    });
  }
};


module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getAnalytics,
};
