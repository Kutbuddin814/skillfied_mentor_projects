import { useContext, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CreditCard, ShoppingBag, ArrowLeft, Loader2, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";
import { CartContext } from "../context/CartContext";
import API from "../services/api";
import "./Checkout.css";

function Checkout() {
  const { cart, setCart } = useContext(CartContext); // Destructure setCart to clear memory contextual states safely
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [userData, setUserData] = useState({ name: "Platform User", email: "user@example.com" });

  // Dynamically load principal user session variables to prevent hardcoded pre-fills
  useEffect(() => {
    try {
      const activeUser = JSON.parse(localStorage.getItem("user"));
      if (activeUser) {
        setUserData({
          name: activeUser.name || "Platform User",
          email: activeUser.email || "user@example.com"
        });
      }
    } catch (err) {
      console.error("USER_CONTEXT_PARSE_ERR:", err);
    }
  }, []);

  // Safe pricing aggregation mapping logic (handles alternate item field schemas item.qty || item.quantity)
  const total = cart.reduce((acc, item) => {
    const quantity = item.qty || item.quantity || 0;
    return acc + (Number(item.price) * quantity);
  }, 0);

  const handlePayment = async () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    setStatusMsg("");

    try {
      // Step 1: Request transaction order generation from your backend ecosystem
      const { data } = await API.post("/payment/create-order", {
        amount: total,
      });

      // Step 2: Formulate premium integration parameter options for the Razorpay overlay window
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        order_id: data.id,
        name: "SecureGate Nexus",
        description: "Platform Resource Provisioning",
        image: "https://placehold.co/128x128/121824/10b981?text=SG", // Optional: replace with your brand icon asset location
        
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
          emi: false,
          paylater: false,
        },
        
        prefill: {
          name: userData.name,
          email: userData.email,
          contact: "9999999999", // Maintain security mask or collect explicitly via form input fields if necessary
        },
        
        theme: {
          color: "#10b981", // Mutated signature emerald accent to match system theme colors seamlessly
        },
        
        handler: async (response) => {
          try {
            setStatusMsg("Payment verified. Securing your receipt node...");
            setIsError(false);

            // Step 3: Dispatch full purchase data mapping records to storage backend API
            await API.post("/orders", {
              orderItems: cart.map((item) => ({
                product: item._id,
                name: item.name,
                quantity: item.qty || item.quantity,
                price: item.price,
              })),
              totalPrice: total,
              isPaid: true,
              paymentDetails: response // Pass verification hashes through upstream if monitored by backend schemas
            });

            // Clear platform memory array caches explicitly
            localStorage.removeItem("cart");
            if (setCart) setCart([]);

            setIsError(false);
            setStatusMsg("Transaction completed successfully! Preparing invoice redirect...");

            setTimeout(() => {
              navigate("/orders");
            }, 1800);
          } catch (verifyError) {
            console.error("ORDER_PROVISIONING_EXCEPTION:", verifyError);
            setIsError(true);
            setIsProcessing(false);
            setStatusMsg("Payment settled, but data ledger synchronization failed. Contact platform support.");
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setStatusMsg("Transaction window terminated by authorization principal.");
            setIsError(true);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (error) {
      console.error("GATEWAY_INITIALIZATION_ERROR:", error);
      setIsProcessing(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Communication failure with transactional payment aggregators.");
    }
  };

  return (
    <div className="checkout-viewport">
      {/* Toast Notification Matrix Layer */}
      {statusMsg && (
        <div className={`toast-notification ${isError ? "toast-error" : "toast-success"}`}>
          {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span className="toast-text">{statusMsg}</span>
        </div>
      )}

      {/* Primary Dashboard Layout Space */}
      <div className="checkout-container-flex">
        
        {/* Left Hand Column Side: Item Manifest Matrix Workspace */}
        <section className="checkout-main-content">
          <div className="checkout-nav-header">
            <Link to="/products" className="back-catalog-link">
              <ArrowLeft size={16} />
              <span>Return to Asset Catalog</span>
            </Link>
          </div>

          <h1 className="checkout-title">Review Order Manifest</h1>
          <p className="checkout-subtitle">Verify items selected for platform integration provisioning</p>

          {cart.length === 0 ? (
            <div className="checkout-empty-state">
              <ShoppingBag size={40} />
              <h3>Your active cart configuration is empty</h3>
              <p>Return to our application listings node space to add items prior to checking out.</p>
              <Link to="/products" className="checkout-empty-action-btn">Browse Products</Link>
            </div>
          ) : (
            <div className="checkout-manifest-scroll-feed">
              {cart.map((item, index) => (
                <div key={item._id || index} className="checkout-item-node-row">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="item-thumbnail-preview" />
                  )}
                  <div className="item-info-meta">
                    <h3 className="item-name-header">{item.name}</h3>
                    <p className="item-description-subtext">{item.description || "System production environment configuration license."}</p>
                  </div>
                  <div className="item-price-quantity-matrix">
                    <span className="matrix-count-factor">× {item.qty || item.quantity}</span>
                    <span className="matrix-calculated-sum">₹{(Number(item.price) * (item.qty || item.quantity)).toLocaleString("en-IN")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right Hand Column Side: Checkout Balance Summary & Ledger Gateways Card */}
        <aside className="checkout-summary-sidebar">
          <div className="summary-sticky-card">
            <h2 className="sidebar-summary-title">Payment Breakdown</h2>
            
            <div className="sidebar-ledger-table">
              <div className="ledger-row-item">
                <span className="ledger-cell-label">Subtotal Units Count</span>
                <span className="ledger-cell-value">{cart.reduce((acc, item) => acc + (item.qty || item.quantity || 0), 0)} Node items</span>
              </div>
              <div className="ledger-row-item">
                <span className="ledger-cell-label">Operational Gateway Duties</span>
                <span className="ledger-cell-value text-emerald-color">FREE / WAIVED</span>
              </div>
              
              <div className="ledger-row-divider" />
              
              <div className="ledger-row-item row-total-emphasis">
                <span className="ledger-cell-label">Total Payable Invoice</span>
                <div className="ledger-price-block-display">
                  <span className="price-currency-sign">₹</span>
                  <span className="price-numerical-value">{total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            {/* Main Checkout Dispatch Command Action */}
            <button
              onClick={handlePayment}
              className="checkout-gateway-submit-btn"
              disabled={isProcessing || cart.length === 0}
            >
              {isProcessing ? (
                <span className="btn-loading-flex">
                  <Loader2 className="btn-spinner" size={16} /> Initializing Layer...
                </span>
              ) : (
                <>
                  <CreditCard size={18} />
                  <span>Execute Gateway Payment</span>
                </>
              )}
            </button>

            {/* Encryption Trust Verification Stamp Footer */}
            <div className="sidebar-trust-seal-row">
              <ShieldCheck size={16} className="seal-icon" />
              <span>Encrypted via AES-256 Razorpay Integration Architecture.</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default Checkout;