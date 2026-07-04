import { useEffect, useState } from "react";
import { Package, Calendar, CreditCard, ClipboardCheck, AlertCircle, RefreshCw, ShoppingBag } from "lucide-react";
import API from "../services/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await API.get("/orders/myorders");
      setOrders(data);
    } catch (error) {
      console.error("ORDER_RECOVERY_EXCEPTION:", error);
      setErrorMessage("Unable to sync your purchase records with the network server cluster.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="orders-viewport">
      {/* Viewport Dashboard Header */}
      <header className="orders-dashboard-header">
        <div className="header-meta-block">
          <h1 className="orders-title">Purchase History</h1>
          <p className="orders-subtitle">Track, monitor, and audit your platform transactions</p>
        </div>
      </header>

      {/* Exception Fallback Boundary State */}
      {errorMessage && (
        <div className="orders-status-panel panel-error">
          <AlertCircle size={24} />
          <p>{errorMessage}</p>
          <button onClick={fetchOrders} className="retry-action-btn">
            <RefreshCw size={14} /> Re-request Sync
          </button>
        </div>
      )}

      {/* Skeleton Loading State Placeholder */}
      {isLoading && !errorMessage && (
        <div className="orders-flow-container">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="skeleton-order-card flash-pulse">
              <div className="skeleton-meta-row" />
              <div className="skeleton-items-box" />
              <div className="skeleton-footer-row" />
            </div>
          ))}
        </div>
      )}

      {/* Empty Database State Fallback */}
      {!isLoading && !errorMessage && orders.length === 0 && (
        <div className="orders-status-panel panel-empty">
          <ShoppingBag size={32} />
          <h3>No Orders Recorded</h3>
          <p>Your transaction ledger is empty. Initialize a session checkout to generate a receipt record node.</p>
        </div>
      )}

      {/* Primary Active Manifest Renderer Grid */}
      {!isLoading && !errorMessage && orders.length > 0 && (
        <div className="orders-flow-container">
          {orders.map((order) => {
            const statusToken = (order.status || "Pending").toLowerCase();
            
            return (
              <article key={order._id} className="order-receipt-card">
                
                {/* Meta Matrix Header Bar */}
                <div className="receipt-meta-header">
                  <div className="meta-identity-group">
                    <span className="meta-label">TRANSACTION ID</span>
                    <span className="meta-hash-value" title={order._id}>{order._id}</span>
                  </div>
                  
                  <div className="meta-metrics-group">
                    <div className="metric-badge-item">
                      <Calendar size={14} className="metric-icon" />
                      <span>{new Date(order.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>

                    {/* Dynamic Status Badging Nodes */}
                    <div className={`status-pill pill-status-${statusToken}`}>
                      <ClipboardCheck size={12} />
                      <span className="status-label-text">{order.status || "Pending"}</span>
                    </div>

                    <div className={`status-pill ${order.isPaid ? "pill-paid" : "pill-unpaid"}`}>
                      <CreditCard size={12} />
                      <span className="status-label-text">{order.isPaid ? "Settled" : "Unpaid"}</span>
                    </div>
                  </div>
                </div>

                {/* Main Nested Product Item List Block */}
                {order.orderItems && order.orderItems.length > 0 && (
                  <div className="receipt-manifest-manifest">
                    <h4 className="manifest-block-title">
                      <Package size={14} /> Provisioned Manifest Assets
                    </h4>
                    <div className="manifest-items-box">
                      {order.orderItems.map((item, index) => (
                        <div key={index} className="manifest-item-row">
                          <div className="item-identity-cell">
                            <span className="item-bullet-point" />
                            <span className="item-name-string">{item.name}</span>
                          </div>
                          <div className="item-math-cell">
                            <span className="math-multiplier">× {item.quantity}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Final Checkout Ledger Balance Footer Row */}
                <div className="receipt-ledger-footer">
                  <span className="ledger-balance-label">Total Invoice Amount</span>
                  <div className="ledger-price-block">
                    <span className="ledger-currency">₹</span>
                    <span className="ledger-value">{Number(order.totalPrice).toLocaleString("en-IN")}</span>
                  </div>
                </div>

              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Orders;