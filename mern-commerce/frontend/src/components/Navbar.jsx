import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { ShoppingBag, ShoppingCart, ShieldCheck, LogOut, Menu, X, Package, Layers } from "lucide-react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, setCart } = useContext(CartContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Safe user context reading matrix container block
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  const totalItems = cart.reduce((acc, item) => acc + (item.qty || 0), 0);

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("cart");
      if (setCart) setCart([]);
    } catch (err) {
      console.error("LOGOUT_FLUSH_EXCEPTION:", err);
    }
    setMobileMenuOpen(false);
    navigate("/");
  };

  // Helper function to dynamically add active underline styling tokens to tabs
  const isActiveTab = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="global-navbar-frame">
      <div className="navbar-inner-wrapper">
        
        {/* Brand Core Navigation Node */}
        <Link to={user?.role === "admin" ? "/admin" : "/products"} className="brand-anchor" onClick={() => setMobileMenuOpen(false)}>
          <div className="brand-logo-icon">
            <ShoppingBag size={18} />
          </div>
          <span className="brand-string-title">SecureGate Nexus</span>
        </Link>

        {/* Mobile View Toggle Action Control Element */}
        <button className="mobile-menu-toggle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Navigation Control Panel">
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* System Routing Controls Nav Map Links Wrapper Container */}
        <div className={`nav-links-cluster-outer ${mobileMenuOpen ? "mobile-menu-active" : ""}`}>
          <div className="nav-navigation-links">
            
            {user?.role === "admin" ? (
              <>
                <Link to="/admin" className={isActiveTab("/admin")} onClick={() => setMobileMenuOpen(false)}>
                  <Layers size={15} />
                  <span>Dashboard</span>
                </Link>

                <Link to="/admin/orders" className={isActiveTab("/admin/orders")} onClick={() => setMobileMenuOpen(false)}>
                  <Package size={15} />
                  <span>Fulfillment Logs</span>
                </Link>
                
                <div className="navbar-context-indicator indicator-role-admin">
                  <ShieldCheck size={13} /> <span>Admin Secure Mode</span>
                </div>
              </>
            ) : (
              <>
                <Link to="/products" className={isActiveTab("/products")} onClick={() => setMobileMenuOpen(false)}>
                  <span>Products</span>
                </Link>

                <Link to="/orders" className={isActiveTab("/orders")} onClick={() => setMobileMenuOpen(false)}>
                  <span>My Orders</span>
                </Link>

                <Link to="/cart" className={isActiveTab("/cart")} onClick={() => setMobileMenuOpen(false)}>
                  <div className="cart-link-content-wrapper">
                    <ShoppingCart size={15} />
                    <span>Cart</span>
                    {totalItems > 0 && (
                      <span className="navbar-cart-counter-badge bounce-pop">
                        {totalItems}
                      </span>
                    )}
                  </div>
                </Link>
              </>
            )}

          </div>

          {/* Destructive Log Out Command Action Component */}
          <div className="nav-actions-footer-block">
            <button onClick={handleLogout} className="navbar-logout-action-btn">
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;