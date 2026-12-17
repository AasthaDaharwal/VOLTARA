import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingBag, Package, ArrowLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import "./ProductDetails.css";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import API_URL from "../../api";


function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/products/${id}`
        );

        const data = await response.json();

        if (data.success) {
          setProduct(data.product);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;

  if (!product) return <p>Product not found.</p>;

  return (
    <main className="product-details-page">
      <Link to="/shop" className="back-to-shop">
        <ArrowLeft size={18} /> Back to Shop
      </Link>

      <div className="product-details-container">
        <div className="details-image">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <Package size={70} />
          )}
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="details-description">{product.description}</p>

          <h2>₹{product.price.toLocaleString("en-IN")}</h2>

          <p className="details-stock">
            {product.stock > 0
              ? `${product.stock} units available`
              : "Out of Stock"}
          </p>

          <div className="quantity-control">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((q) => Math.min(product.stock, q + 1))
              }
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>

          <button
  className="details-cart-button"
  disabled={product.stock === 0}
  onClick={() => {
    addToCart(product, quantity);
    alert(`${quantity} ${product.name} added to cart!`);
  }}
>
            <ShoppingBag size={18} />
            Add to Cart
          </button>

          <button
  className={`details-wishlist-button ${
    isInWishlist(product._id) ? "active" : ""
  }`}
  onClick={() => toggleWishlist(product)}
>
  <Heart
    size={18}
    fill={isInWishlist(product._id) ? "currentColor" : "none"}
  />
  {isInWishlist(product._id)
    ? "Remove from Wishlist"
    : "Add to Wishlist"}
</button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
