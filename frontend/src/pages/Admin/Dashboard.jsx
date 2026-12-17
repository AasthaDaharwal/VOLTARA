
import { useEffect, useState } from "react";

import {
  Package,
  MoreHorizontal,
  Boxes,
  IndianRupee,
  AlertTriangle,
  Search,
  Bell,
  Plus,
} from "lucide-react";

import "./Dashboard.css";
import API_URL from "../../api";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch products");
        }

        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const totalProducts = products.length;

  const inventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  const lowStockItems = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  ).length;

  const outOfStockItems = products.filter(
    (product) => product.stock === 0
  ).length;

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  const stats = [
    {
      title: "Total Products",
      value: totalProducts.toLocaleString("en-IN"),
      icon: Package,
      color: "blue",
    },
    {
      title: "Total Inventory Value",
      value: `₹${inventoryValue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "purple",
    },
    {
      title: "Low Stock Items",
      value: lowStockItems,
      icon: AlertTriangle,
      color: "orange",
    },
    {
      title: "Total Categories",
      value: totalCategories,
      icon: Boxes,
      color: "green",
    },
  ];

  return (
    <div className="dashboard-overview">
      <header className="topbar">
        <div>
          <span className="breadcrumb">Workspace / Dashboard</span>
          <h2>Dashboard Overview</h2>
        </div>

        <div className="topbar-actions">
          <div className="search-box">
            <Search size={17} />
            <input placeholder="Search anything..." />
          </div>

          <button className="icon-button">
            <Bell size={19} />
          </button>

          <button className="add-product-btn">
            <Plus size={17} /> Add Product
          </button>
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <h1>Good to see you, Admin 👋</h1>
          <p>Here's what's happening with your inventory today.</p>
        </div>

        <span className="date-label">Inventory Management</span>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={index}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div className="stat-info">
                <p>{stat.title}</p>
                <h2>{loading ? "..." : stat.value}</h2>
                <span>Live inventory data</span>
              </div>

              <button className="more-btn">
                <MoreHorizontal size={19} />
              </button>
            </div>
          );
        })}
      </section>

      <section className="content-grid">
        <div className="panel inventory-panel">
          <div className="panel-header">
            <div>
              <h3>Inventory Overview</h3>
              <p>Current stock distribution</p>
            </div>
          </div>

          <div className="inventory-chart">
            <div className="chart-summary">
              <h2>
                {loading
                  ? "..."
                  : products
                      .reduce((total, product) => total + product.stock, 0)
                      .toLocaleString("en-IN")}
                <span> units</span>
              </h2>
              <p>Total units currently in stock</p>
            </div>

            <div className="chart-bars">
              {products.length === 0 && !loading ? (
                <p>No inventory data available.</p>
              ) : (
                products.slice(0, 12).map((product) => {
                  const maxStock = Math.max(
                    ...products.map((item) => item.stock),
                    1
                  );

                  return (
                    <div className="bar-column" key={product._id}>
                      <div
                        className="bar"
                        style={{
                          height: `${Math.max(
                            (product.stock / maxStock) * 100,
                            4
                          )}%`,
                        }}
                      ></div>
                      <small>{product.name.slice(0, 7)}</small>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="panel stock-panel">
          <div className="panel-header">
            <div>
              <h3>Stock Summary</h3>
              <p>Product availability</p>
            </div>
          </div>

          <div className="stock-summary">
            <div className="stock-circle">
              <div>
                <h2>{loading ? "..." : totalProducts}</h2>
                <span>Total Products</span>
              </div>
            </div>

            <div className="stock-legend">
              <p>
                <i className="dot blue-dot"></i>
                In Stock
                <strong>
                  {loading
                    ? "..."
                    : totalProducts - lowStockItems - outOfStockItems}
                </strong>
              </p>

              <p>
                <i className="dot orange-dot"></i>
                Low Stock
                <strong>{loading ? "..." : lowStockItems}</strong>
              </p>

              <p>
                <i className="dot red-dot"></i>
                Out of Stock
                <strong>{loading ? "..." : outOfStockItems}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="panel products-panel">
        <div className="panel-header">
          <div>
            <h3>Recent Products</h3>
            <p>Latest products from your database</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading products...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="6">No products found.</td>
                </tr>
              ) : (
                [...products]
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt) - new Date(a.createdAt)
                  )
                  .slice(0, 5)
                  .map((product) => {
                    const status =
                      product.stock === 0
                        ? "Out of Stock"
                        : product.stock <= 10
                        ? "Low Stock"
                        : "In Stock";

                    return (
                      <tr key={product._id}>
                        <td>
                          <strong>{product.name}</strong>
                        </td>
                        <td>{product.sku}</td>
                        <td>{product.category}</td>
                        <td>₹{product.price.toLocaleString("en-IN")}</td>
                        <td>{product.stock}</td>
                        <td>
                          <span
                            className={`status ${status
                              .toLowerCase()
                              .replaceAll(" ", "-")}`}
                          >
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
