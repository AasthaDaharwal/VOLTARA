
import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2, Package, X } from "lucide-react";
import "./Products.css";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  sku: "",
  stock: "",
  image: "",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 10) return "Low Stock";
    return "In Stock";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const addProduct = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not add product");
      }

      await fetchProducts();
      setFormData(initialForm);
      setShowForm(false);
      alert("Product added successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete product");
      }

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );

      alert("Product deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="admin-products">
      <div className="products-heading">
        <div>
          <span className="breadcrumb">Workspace / Products</span>
          <h1>Products</h1>
          <p>Manage your store inventory and products.</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={17} /> Add Product
        </button>
      </div>

      {showForm && (
        <div className="product-form-overlay">
          <div className="product-form-modal">
            <div className="product-form-heading">
              <div>
                <h2>Add New Product</h2>
                <p>Enter the details of your new product.</p>
              </div>
              <button
                type="button"
                className="close-form-btn"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={addProduct}>
              <label>Product Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter product description"
                rows="3"
              />

              <div className="product-form-row">
                <div>
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="599"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label>Stock Quantity</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="30"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="product-form-row">
                <div>
                  <label>Category</label>
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="Electronics"
                    required
                  />
                </div>
                <div>
                  <label>SKU</label>
                  <input
                    name="sku"
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder="MOUSE001"
                    required
                  />
                </div>
              </div>

              <label>Image URL</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />

              <div className="product-form-actions">
                <button
                  type="button"
                  className="cancel-form-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="save-product-btn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="products-toolbar">
        <div className="products-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by product name, SKU or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredProducts.length} Products</span>
      </div>

      <div className="products-table-panel">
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
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7">Loading products...</td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    <Package size={30} />
                    <p>No products found.</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const status = getStatus(product.stock);

                  return (
                    <tr key={product._id}>
                      <td><strong>{product.name}</strong></td>
                      <td>{product.sku}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price.toLocaleString("en-IN")}</td>
                      <td>{product.stock}</td>
                      <td>
                        <span className={`status ${status.toLowerCase().replaceAll(" ", "-")}`}>
                          {status}
                        </span>
                      </td>
                      <td>
                        <div className="product-actions">
                          <button title="Edit product" disabled>
                            <Pencil size={17} />
                          </button>
                          <button
                            title="Delete product"
                            onClick={() => deleteProduct(product._id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Products;
