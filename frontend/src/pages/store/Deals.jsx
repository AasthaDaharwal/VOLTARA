
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Tag, ArrowRight, Package } from "lucide-react";
import "./Deals.css";
import API_URL from "../../api";

function Deals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const data = await response.json();

        if (data.success) {
          const discountedProducts = data.products.filter(
            (product) =>
              product.discountPrice != null &&
              product.discountPrice > 0 &&
              product.discountPrice < product.price
          );

          setProducts(discountedProducts);
        }
      } catch (error) {
        console.error("Error fetching deals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  return (
    <main className="deals-page">
      <section className="deals-hero">
        <span className="deals-eyebrow">
          <Tag size={15} /> VOLTARA SPECIAL OFFERS
        </span>

        <h1>Deals Worth <span>Discovering.</span></h1>

        <p>
          Exceptional technology. Exclusive prices.
          Find your next favourite at a better price.
        </p>

        <a href="#available-deals" className="deals-hero-btn">
          Explore Deals <ArrowRight size={17} />
        </a>
      </section>

      <section className="deals-content" id="available-deals">
        <div className="deals-heading">
          <div>
            <span>EXCLUSIVE OFFERS</span>
            <h2>Today's Best Deals</h2>
          </div>

          <p>{products.length} offers available</p>
        </div>

        {loading ? (
          <p className="deals-message">Loading deals...</p>
        ) : products.length === 0 ? (
          <div className="no-deals">
            <Tag size={35} />
            <h3>No deals available right now</h3>
            <p>Check back soon for exclusive offers.</p>
            <Link to="/shop">Explore All Products</Link>
          </div>
        ) : (
          <div className="deals-grid">
            {products.map((product) => {
              const discount = Math.round(
                ((product.price - product.discountPrice) /
                  product.price) *
                  100
              );

              return (
                <article className="deal-card" key={product._id}>
                  <Link
                    to={`/product/${product._id}`}
                    className="deal-image"
                  >
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <Package size={55} />
                    )}

                    <span className="deal-discount">
                      {discount}% OFF
                    </span>
                  </Link>

                  <div className="deal-info">
                    <span className="deal-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="deal-prices">
                      <strong>
                        ₹{product.discountPrice.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.price.toLocaleString("en-IN")}
                      </del>
                    </div>

                    <Link
                      to={`/product/${product._id}`}
                      className="deal-button"
                    >
                      <ShoppingBag size={17} />
                      View Product
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Deals;
