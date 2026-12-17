
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import API_URL from "../../api";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Headphones,
  Package,
  ShoppingBag,
} from "lucide-react";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
  `${API_URL}/api/products`
);

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            DISCOVER THE FUTURE
          </span>

          <h1>
            Technology
            <br />
            <span>Elevated.</span>
          </h1>

          <p className="hero-description">
            Experience innovation in every detail. Discover thoughtfully
            selected electronics and everyday technology designed to move
            you forward.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="hero-primary-btn">
              Shop Collection <ArrowRight size={18} />
            </Link>

            <Link to="/shop" className="hero-secondary-btn">
              Explore Categories
            </Link>
          </div>

          <div className="hero-trust">
            <div>
              <ShieldCheck size={19} />
              <span>Genuine Products</span>
            </div>

            <div>
              <Truck size={19} />
              <span>Reliable Delivery</span>
            </div>

            <div>
              <Headphones size={19} />
              <span>Customer Support</span>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=85"
              alt="Premium collection of modern electronic devices"
            />
          </div>

          <div className="hero-floating-card">
            <span>THE VOLTARA EXPERIENCE</span>
            <strong>Innovation meets elegance.</strong>
          </div>

          <div className="hero-decoration"></div>
        </div>
      </section>

      {/* HERO BOTTOM STRIP */}
      <section className="hero-bottom">
        <span>CURATED TECHNOLOGY</span>
        <span>DESIGNED FOR EVERYDAY LIFE</span>
        <span>BUILT AROUND YOU</span>
      </section>

      
{/* CATEGORIES SECTION */}
<section className="categories-section">
  <div className="categories-heading">
    <div>
      <span className="section-eyebrow">
        EXPLORE OUR COLLECTION
      </span>
      <h2>
        Shop by <span>Categories.</span>
      </h2>
      <p>
        Find the technology that fits your lifestyle.
      </p>
    </div>

    <Link to="/shop" className="view-all-link">
      View All Products →
    </Link>
  </div>

  <div className="categories-grid">

    {/* Electronics */}
    <Link
      to="/shop?category=Electronics"
      className="category-card category-large"
    >
      <img
        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=85"
        alt="Electronics"
      />
      <div className="category-overlay">
        <span>01 / TECHNOLOGY</span>
        <h3>Electronics</h3>
        <p>Explore Collection →</p>
      </div>
    </Link>

    {/* Accessories */}
    <Link
      to="/shop?category=Accessories"
      className="category-card"
    >
      <img
        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85"
        alt="Accessories"
      />
      <div className="category-overlay">
        <span>02 / ACCESSORIES</span>
        <h3>Accessories</h3>
        <p>Explore Collection →</p>
      </div>
    </Link>

    {/* Audio */}
    <Link
      to="/shop?category=Audio"
      className="category-card"
    >
      <img
        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85"
        alt="Audio and headphones"
      />
      <div className="category-overlay">
        <span>03 / SOUND</span>
        <h3>Audio & Headphones</h3>
        <p>Explore Collection →</p>
      </div>
    </Link>

    {/* Wearables */}
    <Link
      to="/shop?category=Wearables"
      className="category-card"
    >
      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85"
        alt="Smartwatch"
      />
      <div className="category-overlay">
        <span>04 / LIFESTYLE</span>
        <h3>Smart Wearables</h3>
        <p>Explore Collection →</p>
      </div>
    </Link>

  </div>
</section>


      {/* FEATURED PRODUCTS SECTION */}
      <section className="featured-section">

        <div className="featured-heading">
          <div>
            <span className="section-eyebrow">
              HANDPICKED FOR YOU
            </span>

            <h2>
              Featured <span>Products.</span>
            </h2>

            <p>
              Discover technology designed to make every day better.
            </p>
          </div>

          <Link to="/shop" className="view-all-link">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="product-message">
            Loading products...
          </div>
        ) : error ? (
          <div className="product-message">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="product-message">
            No products available yet.
          </div>
        ) : (

          <div className="featured-grid">

            {products.slice(0, 4).map((product) => (

              <article
                className="featured-card"
                key={product._id}
              >

                {/* PRODUCT IMAGE - CLICK TO OPEN DETAILS */}
                <Link
                  to={`/product/${product._id}`}
                  className="featured-card-link"
                >
                  <div className="product-image">

                    <span className="product-category">
                      {product.category}
                    </span>

                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="product-placeholder">
                        <Package
                          size={58}
                          strokeWidth={1.2}
                        />
                        <span>VOLTARA</span>
                      </div>
                    )}

                    <span className="product-stock">
                      {product.stock > 0
                        ? "In Stock"
                        : "Out of Stock"}
                    </span>

                  </div>
                </Link>

                {/* PRODUCT INFORMATION */}
                <div className="product-info">

                  <Link
                    to={`/product/${product._id}`}
                    className="featured-card-text"
                  >
                    <span className="product-sku">
                      SKU: {product.sku}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>
                  </Link>

                  {/* PRICE AND ADD TO CART */}
                  <div className="product-card-bottom">

                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <button
                      className="product-cart-btn"
                      disabled={product.stock <= 0}
                      onClick={() => {
                        addToCart(product, 1);
                        alert(
                          `${product.name} added to cart!`
                        );
                      }}
                    >
                      <ShoppingBag size={17} />
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}
        </section>



{/* PROMOTIONAL BANNER */}
<section className="promo-section">
  <div className="promo-content">
    <span className="promo-eyebrow">
      EXCLUSIVE VOLTARA OFFER
    </span>

    <h2>
      Upgrade Your
      <br />
      <span>Everyday Tech.</span>
    </h2>

    <p>
      Discover premium technology that brings innovation,
      performance and elegance together.
    </p>

    <Link to="/shop" className="promo-btn">
      Explore Collection
      <ArrowRight size={18} />
    </Link>

    <span className="promo-note">
      TECHNOLOGY, ELEVATED.
    </span>
  </div>

  <div className="promo-visual">
    <img
      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85"
      alt="Premium wireless headphones"
    />
    <div className="promo-image-label">
      <span>VOLTARA COLLECTION</span>
      <strong>Experience More.</strong>
    </div>
  </div>
</section>



{/* WHY CHOOSE VOLTARA SECTION */}
<section className="why-voltara-section">

  <div className="why-voltara-heading">
    <span className="section-eyebrow">THE VOLTARA PROMISE</span>
    <h2>Why Choose <span>VOLTARA?</span></h2>
    <p>More than technology. A better shopping experience.</p>
  </div>

  <div className="why-voltara-grid">

    <div className="why-voltara-card">
      <div className="why-voltara-icon">
        <ShieldCheck size={27} />
      </div>
      <h3>Genuine Products</h3>
      <p>Explore carefully selected electronics with quality in mind.</p>
    </div>

    <div className="why-voltara-card">
      <div className="why-voltara-icon">
        <Package size={27} />
      </div>
      <h3>Secure Shopping</h3>
      <p>Enjoy a simple and reliable shopping experience.</p>
    </div>

    <div className="why-voltara-card">
      <div className="why-voltara-icon">
        <Truck size={27} />
      </div>
      <h3>Reliable Delivery</h3>
      <p>Get your technology delivered with care and attention.</p>
    </div>

    <div className="why-voltara-card">
      <div className="why-voltara-icon">
        <Headphones size={27} />
      </div>
      <h3>Customer Support</h3>
      <p>We're here to help make your shopping experience better.</p>
    </div>

  </div>
</section>



{/* NEWSLETTER SECTION */}
<section className="newsletter-section">
  <div className="newsletter-content">
    <span className="section-eyebrow">STAY CONNECTED</span>

    <h2>
      Technology Updates.
      <br />
      <span>Delivered to You.</span>
    </h2>

    <p>
      Be the first to discover new arrivals, exciting offers
      and the latest from VOLTARA.
    </p>

    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thank you for subscribing to VOLTARA!");
        e.target.reset();
      }}
    >
      <input
        type="email"
        placeholder="Enter your email address"
        required
      />

      <button type="submit">
        Subscribe <ArrowRight size={17} />
      </button>
    </form>

    <span className="newsletter-note">
      Stay updated. No unnecessary emails.
    </span>
  </div>
</section>





    </main>
  );
}

export default Home;
