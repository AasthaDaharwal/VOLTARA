
import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <p>YOUR SHOPPING BAG</p>
        <h1>Shopping Cart</h1>
        <Link to="/shop" className="continue-shopping-btn">
  ← Continue Shopping
</Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={55} />
          <h2>Your cart is empty</h2>
          <p>Discover products designed to elevate your everyday life.</p>
          <Link to="/shop">Explore Products</Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item._id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      disabled={item.quantity >= item.stock}
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() => removeFromCart(item._id)}
                  >
                    <Trash2 size={15} /> Remove
                  </button>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div>
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Shipping</span>
              <strong>Calculated at checkout</strong>
            </div>

            <hr />

            <div className="cart-total">
              <span>Total</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button disabled>
              Checkout Coming Soon
            </button>

            <Link to="/shop">
              <ArrowLeft size={15} /> Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;
