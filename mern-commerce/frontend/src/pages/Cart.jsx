import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Receipt } from "lucide-react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, addToCart, decreaseQty } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-viewport">
      {/* Structural Workspace Framework Layout */}
      <div className="cart-container-flex">
        
        {/* Left Hand Column Side: Shopping Cart Feed Stream */}
        <section className="cart-main-content">
          <div className="cart-nav-header">
            <Link to="/products" className="back-catalog-link">
              <ArrowLeft size={16} />
              <span>Continue Shopping</span>
            </Link>
          </div>

          <h1 className="cart-title">Your Cart Configuration</h1>
          <p className="cart-subtitle">Review, modify, or audit items staged for session checkout</p>

          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={40} />
              <h3>Your cart is currently unallocated</h3>
              <p>Explore the active deployment platform nodes to add items into your session.</p>
              <Link to="/products" className="cart-empty-action-btn">Browse Assets</Link>
            </div>
          ) : (
            <div className="cart-manifest-feed">
              {cart.map((item) => (
                <article key={item._id} className="cart-item-node-row">
                  {/* Thumbnail Preview Area Container */}
                  <div className="cart-item-media">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="cart-thumb-img" />
                    ) : (
                      <div className="cart-thumb-missing">Asset Icon</div>
                    )}
                  </div>

                  {/* Item Description Framework block */}
                  <div className="cart-item-meta">
                    <h3 className="cart-item-name" title={item.name}>{item.name}</h3>
                    <p className="cart-item-price-label">Unit Price: ₹{Number(item.price).toLocaleString("en-IN")}</p>
                  </div>

                  {/* Quantitative Adjustment Module */}
                  <div className="cart-quantity-control-cluster">
                    <button 
                      onClick={() => decreaseQty(item._id)} 
                      className="qty-adjust-action-btn"
                      title="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-numerical-display">{item.qty}</span>
                    <button 
                      onClick={() => addToCart(item)} 
                      className="qty-adjust-action-btn"
                      title="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Calculated Subtotal Matrix Space */}
                  <div className="cart-item-subtotal-cell">
                    <span className="subtotal-label">Subtotal</span>
                    <span className="subtotal-value">₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                  </div>

                  {/* Destructive De-allocation Action Button Control */}
                  <button 
                    onClick={() => removeFromCart(item._id)} 
                    className="cart-remove-destructive-btn"
                    title="Remove item from manifest"
                  >
                    <Trash2 size={16} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right Hand Column Side: Staged Cart Balance Execution Dashboard Panel */}
        {cart.length > 0 && (
          <aside className="cart-summary-sidebar">
            <div className="summary-sticky-card">
              <h2 className="sidebar-summary-title">Order Cost Ledger</h2>
              
              <div className="sidebar-ledger-table">
                <div className="ledger-row-item">
                  <span className="ledger-cell-label">Allocated Instances</span>
                  <span className="ledger-cell-value">{cart.reduce((acc, item) => acc + item.qty, 0)} Units</span>
                </div>
                <div className="ledger-row-item">
                  <span className="ledger-cell-label">System Gateway Handling</span>
                  <span className="ledger-cell-value text-emerald-color">PROVISIONED</span>
                </div>
                
                <div className="ledger-row-divider" />
                
                <div className="ledger-row-item row-total-emphasis">
                  <span className="ledger-cell-label">Estimated Total</span>
                  <div className="ledger-price-block-display">
                    <span className="price-currency-sign">₹</span>
                    <span className="price-numerical-value">{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              {/* Execution Router Step Command Button */}
              <button
                onClick={() => navigate("/checkout")}
                className="cart-checkout-forward-btn"
              >
                <CreditCard size={18} />
                <span>Advance to Checkout Gateway</span>
              </button>

              <div className="sidebar-trust-seal-row">
                <Receipt size={14} className="seal-icon" />
                <span>Adjustments to configuration are verified real-time before transaction handshakes.</span>
              </div>
            </div>
          </aside>
        )}

      </div>
    </div>
  );
}

export default Cart;