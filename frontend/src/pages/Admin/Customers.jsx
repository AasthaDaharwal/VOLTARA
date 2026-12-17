
import { useEffect, useState } from "react";
import { Search, Users, Mail, CalendarDays } from "lucide-react";
import "./Customers.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/auth/customers",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch customers");
        }

        if (data.success) {
          setCustomers(data.customers);
        }
      } catch (error) {
        console.error("Customers error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="admin-customers">
      <div className="customers-heading">
        <div>
          <span className="breadcrumb">Workspace / Customers</span>
          <h1>Customers</h1>
          <p>Manage and view your registered customers.</p>
        </div>
      </div>

      <div className="customers-stats">
        <div className="customer-stat-card">
          <span>Total Customers</span>
          <h2>{customers.length}</h2>
        </div>

        <div className="customer-stat-card">
          <span>Registered Accounts</span>
          <h2>{customers.length}</h2>
        </div>
      </div>

      <div className="customers-toolbar">
        <div className="customers-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredCustomers.length} Customers</span>
      </div>

      <div className="customers-table-panel">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>EMAIL ADDRESS</th>
                <th>ROLE</th>
                <th>JOINED DATE</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4">Loading customers...</td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="customers-empty">
                    <Users size={30} />
                    <p>No customers found.</p>
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer._id}>
                    <td>
                      <div className="customer-name-cell">
                        <div className="customer-avatar">
                          {customer.name?.charAt(0).toUpperCase()}
                        </div>
                        <strong>{customer.name}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="customer-email-cell">
                        <Mail size={15} />
                        {customer.email}
                      </span>
                    </td>

                    <td>
                      <span className="customer-role">Customer</span>
                    </td>

                    <td>
                      <span className="customer-date">
                        <CalendarDays size={15} />
                        {formatDate(customer.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;
