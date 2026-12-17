
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Camera, BriefcaseBusiness } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            VOLTARA<span>.</span>
          </Link>

          <p className="footer-tagline">
            Technology, Elevated.
          </p>

          <p className="footer-description">
            Discover premium technology designed to make
            everyday life smarter, simpler and better.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Camera size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop All</Link>
          <Link to="/shop?category=Electronics">Electronics</Link>
          <Link to="/shop?category=Accessories">Accessories</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>
{/* Customer Support */}
<div className="footer-column">
  <h3>Customer Care</h3>
  <Link to="/shop">Browse Products</Link>
  <Link to="/cart">Your Cart</Link>
  <Link to="/contact">Contact Support</Link>
  <Link to="/help">Help & Assistance</Link>
</div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <Mail size={17} />
            <span>support@voltara.com</span>
          </p>

          <p>
            <MapPin size={17} />
            <span>India</span>
          </p>

          <Link to="/shop" className="footer-shop-link">
            Explore Collection <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} VOLTARA. All rights reserved.</p>
        <p>Technology, Elevated.</p>
      </div>
    </footer>
  );
}

export default Footer;