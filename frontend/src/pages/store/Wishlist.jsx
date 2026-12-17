
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <Heart size={28} />
        <h1>My Wishlist</h1>
        <p>Your saved technology, all in one place.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={50} />
          <h2>Your wishlist is empty</h2>
          <p>Save your favourite products to find them here.</p>
          <Link to="/shop" className="wishlist-shop-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <div className="wishlist-card" key={product._id}>
              <Link to={`/product/${product._id}`} className="wishlist-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <Heart size={45} />
                )}
              </Link>

              <div className="wishlist-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <h4>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </h4>

                <div className="wishlist-actions">
                  <button
                    className="wishlist-cart-button"
                    disabled={product.stock === 0}
                    onClick={() => addToCart(product, 1)}
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </button>

                  <button
                    className="wishlist-remove-button"
                    onClick={() => removeFromWishlist(product._id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
