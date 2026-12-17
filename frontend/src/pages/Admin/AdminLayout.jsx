
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";
import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">V</div>
          <span>VOLTARA</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <LayoutDashboard size={19} /> Dashboard
          </NavLink>

          <NavLink to="/admin/products" className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <Package size={19} /> Products
          </NavLink>

          <NavLink to="/admin/orders" className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <ShoppingCart size={19} /> Orders
          </NavLink>

          <NavLink to="/admin/customers" className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <Users size={19} /> Customers
          </NavLink>

          <NavLink to="/admin/analytics" className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <ChartNoAxesCombined size={19} /> Analytics
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/admin/settings" className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }>
            <Settings size={19} /> Settings
          </NavLink>

          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
