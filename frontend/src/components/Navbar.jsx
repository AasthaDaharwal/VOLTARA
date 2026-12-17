import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Zap
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const { cartItems } = useCart();

  const { wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [
    "Electronics",
    "Audio",
    "Accessories",
    "Wearables",
  ];

  const closeMenus = () => {
    setMenuOpen(false);
    setCategoryOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setSearchTerm("");
    closeMenus();
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

       <Link to="/" className="navbar-brand" onClick={closeMenus}>
  <span className="brand-icon">
    <Zap size={22} />
  </span>

  <span className="brand-text">
    <span className="brand-name">VOLTARA<span>.</span></span>
    <small>TECHNOLOGY, ELEVATED.</small>
  </span>
</Link>
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenus}>Home</Link>
          <Link to="/shop" onClick={closeMenus}>Shop</Link>

          <div className="nav-category-wrapper">
            <button
              className="nav-category-btn"
              onClick={() => setCategoryOpen(!categoryOpen)}
              aria-expanded={categoryOpen}
            >
              Categories
              <ChevronDown size={15} />
            </button>

            {categoryOpen && (
              <div className="category-dropdown">
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/shop?category=${category}`}
                    onClick={closeMenus}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/deals" onClick={closeMenus}>Deals</Link>
        </nav>

        <div className="navbar-actions">

          {searchOpen && (
            <form className="navbar-search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <button type="submit" aria-label="Submit search">
                <Search size={18} />
              </button>
            </form>
          )}

          <button
            className="navbar-icon search-icon"
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <Link
  to="/account"
  className="navbar-icon"
  aria-label="Account"
  onClick={closeMenus}
>
  <UserRound size={20} />
</Link>

          <Link
  to="/wishlist"
  className="navbar-icon cart-icon"
  aria-label="Wishlist"
  onClick={closeMenus}
>
  <Heart size={20} />
  {wishlistCount > 0 && (
    <span className="cart-count">{wishlistCount}</span>
  )}
</Link>

          <Link
            to="/cart"
            className="navbar-icon cart-icon"
            aria-label="Shopping cart"
          >
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </Link>

          <button
            className="mobile-menu"
            onClick={() => {
              setMenuOpen(!menuOpen);
              setCategoryOpen(false);
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;