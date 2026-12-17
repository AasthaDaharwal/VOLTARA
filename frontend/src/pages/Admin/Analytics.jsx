
import { useEffect, useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Package,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "./Analytics.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/orders/analytics`;

const STATUS_COLORS = [
  "#D4AF65",
  "#9C7950",
  "#6F8F72",
  "#6B8EAD",
  "#C87575",
];

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch analytics");
        }

        if (data.success) {
          setAnalytics(data.analytics);
        }
      } catch (error) {
        console.error("Analytics error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;

  if (loading) {
    return (
      <div className="admin-analytics">
        <p>Loading analytics...</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="admin-analytics">
        <h2>Unable to load analytics</h2>
        <p>Please check your backend connection and try again.</p>
      </div>
    );
  }

  const statusData = Object.entries(analytics.orderStatus || {}).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <div className="admin-analytics">
      <div className="analytics-heading">
        <div>
          <span className="breadcrumb">Workspace / Analytics</span>
          <h1>Analytics</h1>
          <p>Track your store performance and sales insights.</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="analytics-stats">
        <div className="analytics-stat-card">
          <div className="analytics-stat-icon">
            <IndianRupee size={21} />
          </div>
          <span>Total Revenue</span>
          <h2>{formatCurrency(analytics.totalRevenue)}</h2>
          <small>Paid orders excluding cancelled orders</small>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon">
            <ShoppingBag size={21} />
          </div>
          <span>Total Orders</span>
          <h2>{analytics.totalOrders}</h2>
          <small>All customer orders</small>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon">
            <TrendingUp size={21} />
          </div>
          <span>Average Order Value</span>
          <h2>{formatCurrency(analytics.averageOrderValue)}</h2>
          <small>Average of paid orders</small>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon">
            <Package size={21} />
          </div>
          <span>Paid Orders</span>
          <h2>{analytics.paidOrders}</h2>
          <small>Successfully paid orders</small>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <div className="analytics-chart-card">
        <div className="analytics-card-heading">
          <div>
            <h2>Monthly Revenue</h2>
            <p>Revenue generated from paid orders</p>
          </div>
          <BarChart3 size={22} />
        </div>

        <div className="analytics-chart">
          {analytics.monthlySales?.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.monthlySales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `₹${value}`} />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), "Revenue"]}
                />
                <Bar
                  dataKey="revenue"
                  fill="#D4AF65"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="analytics-no-data">
              No paid sales data available yet.
            </p>
          )}
        </div>
      </div>

      {/* Status and Products */}
      <div className="analytics-bottom-grid">
        <div className="analytics-chart-card">
          <div className="analytics-card-heading">
            <div>
              <h2>Order Status</h2>
              <p>Distribution of customer orders</p>
            </div>
          </div>

          <div className="analytics-pie-chart">
            {analytics.totalOrders > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    outerRadius={90}
                    label
                  >
                    {statusData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="analytics-no-data">No orders available yet.</p>
            )}
          </div>
        </div>

        <div className="analytics-chart-card">
          <div className="analytics-card-heading">
            <div>
              <h2>Best Selling Products</h2>
              <p>Top 5 products by quantity sold</p>
            </div>
          </div>

          <div className="best-products-list">
            {analytics.bestSellingProducts?.length > 0 ? (
              analytics.bestSellingProducts.map((product, index) => (
                <div className="best-product-item" key={index}>
                  <div className="best-product-rank">
                    {index + 1}
                  </div>

                  <div className="best-product-info">
                    <strong>{product.name}</strong>
                    <small>{product.quantity} units sold</small>
                  </div>

                  <strong className="best-product-revenue">
                    {formatCurrency(product.revenue)}
                  </strong>
                </div>
              ))
            ) : (
              <p className="analytics-no-data">
                No product sales available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
