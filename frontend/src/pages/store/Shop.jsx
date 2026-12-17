
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import "./Shop.css";
import API_URL from "../../api";

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
  setSearch(searchParams.get("search") || "");
}, [searchParams]);

  const selectedCategory = searchParams.get("category") || "All";

  console.log("SELECTED CATEGORY:", selectedCategory);

console.log(
  "PRODUCT CATEGORIES:",
  products.map((product) => product.category)
);

  const [sortOrder, setSortOrder] = useState("default");

  const categories = [
    "All",
    "Electronics",
    "Audio",
    "Accessories",
    "Wearables",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const data = await response.json();

console.log("API RESPONSE:", data);
console.log("PRODUCTS RECEIVED:", data.products);

if (data.success) {
  setProducts(data.products || []);
}
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = products.filter((product) => {
  console.log(
    "CHECKING:",
    product.name,
    "| Product Category:",
    JSON.stringify(product.category),
    "| Selected:",
    JSON.stringify(selectedCategory)
  );

  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category?.trim().toLowerCase() ===
      selectedCategory.trim().toLowerCase();

  console.log("CATEGORY MATCH:", matchesCategory);

  return matchesSearch && matchesCategory;
});

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === "low-high") {
    return a.price - b.price;
  }

  if (sortOrder === "high-low") {
    return b.price - a.price;
  }

  return 0;
});

  return (
    <main className="shop-page">
      <section className="shop-header">
        <p className="shop-eyebrow">THE VOLTARA COLLECTION</p>
        <h1>Explore Our Products</h1>
        <p>Discover technology designed to elevate your everyday life.</p>
      </section>

      <section className="shop-content">
        <div className="shop-toolbar">
          <h2>
            {selectedCategory === "All" ? "All Products" : selectedCategory}
            {" "}({sortedProducts.length})
          </h2>

          <div className="shop-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="shop-sort"
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        <div className="shop-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "active" : ""}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : sortedProducts.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          <div className="shop-grid">
            {sortedProducts.map((product) => (
              <Link
                to={`/product/${product._id}`}
                className="shop-card"
                key={product._id}
              >
                <div className="shop-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <span>VOLTARA</span>
                  )}
                </div>

                <div className="shop-card-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Shop;
