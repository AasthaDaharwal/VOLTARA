
import { useEffect, useState } from "react";
import {
  Search,
  Package,
  Eye,
  X,
} from "lucide-react";
import "./Orders.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/orders`;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch orders");
      }

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error("Orders error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      const response = await fetch(`${API_URL}/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderStatus: newStatus }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      await fetchOrders();

      if (selectedOrder?._id === orderId) {
        setSelectedOrder(data.order);
      }

      alert("Order status updated successfully!");
    } catch (error) {
      console.error("Status update error:", error);
      alert(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleViewDetails = async (orderId) => {
    try {
      const response = await fetch(`${API_URL}/${orderId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch order details");
      }

      if (data.success) {
        setSelectedOrder(data.order);
      }
    } catch (error) {
      console.error("Order details error:", error);
      alert(error.message);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const customerName = order.user?.name || "";
    const orderId = order._id || "";

    return `${customerName} ${orderId}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="admin-orders">
      <div className="orders-heading">
        <div>
          <span className="breadcrumb">Workspace / Orders</span>
          <h1>Orders</h1>
          <p>Manage and track your customer orders.</p>
        </div>
      </div>

      <div className="orders-stats">
        <div className="order-stat-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-stat-card">
          <span>Pending Orders</span>
          <h2>{orders.filter((o) => o.orderStatus === "Pending").length}</h2>
        </div>

        <div className="order-stat-card">
          <span>Delivered Orders</span>
          <h2>{orders.filter((o) => o.orderStatus === "Delivered").length}</h2>
        </div>

        <div className="order-stat-card">
          <span>Total Revenue</span>
          <h2>
            {formatCurrency(
              orders
                .filter((o) => o.paymentStatus === "Paid")
                .reduce((total, o) => total + Number(o.totalAmount || 0), 0)
            )}
          </h2>
        </div>
      </div>

      <div className="orders-toolbar">
        <div className="orders-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by customer or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredOrders.length} Orders</span>
      </div>

      <div className="orders-table-panel">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>ITEMS</th>
                <th>AMOUNT</th>
                <th>PAYMENT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8">Loading orders...</td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="orders-empty">
                    <Package size={30} />
                    <p>No orders found yet.</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                    </td>

                    <td>
                      <strong>{order.user?.name || "Unknown Customer"}</strong>
                      <small className="customer-email">
                        {order.user?.email || ""}
                      </small>
                    </td>

                    <td>{formatDate(order.createdAt)}</td>

                    <td>
                      {order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )}
                    </td>

                    <td>{formatCurrency(order.totalAmount)}</td>

                    <td>
                      <span className={`payment-status ${(order.paymentStatus || "pending").toLowerCase()}`}>
                        {order.paymentStatus || "Pending"}
                      </span>
                    </td>

                    <td>
                      <select
                        className="order-status-select"
                        value={order.orderStatus}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                      >
                        {[
                          "Pending",
                          "Processing",
                          "Shipped",
                          "Delivered",
                          "Cancelled",
                        ].map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <button
                        className="view-order-btn"
                        onClick={() => handleViewDetails(order._id)}
                        title="View order details"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <div className="order-modal-overlay">
          <div className="order-details-modal">
            <div className="order-modal-header">
              <div>
                <h2>Order Details</h2>
                <p>#{selectedOrder._id.slice(-8).toUpperCase()}</p>
              </div>

              <button
                className="close-order-modal"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="order-modal-body">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> {selectedOrder.shippingAddress?.fullName || selectedOrder.user?.name}</p>
              <p><strong>Email:</strong> {selectedOrder.user?.email || "N/A"}</p>
              <p><strong>Phone:</strong> {selectedOrder.shippingAddress?.phone || "N/A"}</p>

              <h3>Shipping Address</h3>
              <p>
                {selectedOrder.shippingAddress?.address},{" "}
                {selectedOrder.shippingAddress?.city},{" "}
                {selectedOrder.shippingAddress?.state} -{" "}
                {selectedOrder.shippingAddress?.pincode}
              </p>

              <h3>Ordered Products</h3>

              {selectedOrder.items?.map((item, index) => (
                <div className="order-detail-item" key={index}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </div>
              ))}

              <div className="order-detail-total">
                <span>Total Amount</span>
                <strong>{formatCurrency(selectedOrder.totalAmount)}</strong>
              </div>

              <h3>Payment Information</h3>
              <p><strong>Method:</strong> {selectedOrder.paymentMethod}</p>
              <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus}</p>
              <p><strong>Order Date:</strong> {formatDate(selectedOrder.createdAt)}</p>

              <h3>Update Order Status</h3>
              <select
                className="order-status-select modal-status-select"
                value={selectedOrder.orderStatus}
                disabled={updatingId === selectedOrder._id}
                onChange={(e) =>
                  handleStatusChange(selectedOrder._id, e.target.value)
                }
              >
                {[
                  "Pending",
                  "Processing",
                  "Shipped",
                  "Delivered",
                  "Cancelled",
                ].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
