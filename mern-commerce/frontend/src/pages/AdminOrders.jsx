import { useEffect, useState } from "react";
import { ShieldAlert, User, Mail, DollarSign, Package, CheckCircle2, AlertCircle, RefreshCw, Layers } from "lucide-react";
import API from "../services/api";
import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null); // Local tracker for async execution spinners

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await API.get("/orders/admin");
      setOrders(data);
    } catch (error) {
      console.error("ADMIN_ORDER_SYNC_EXCEPTION:", error);
      setErrorMessage("Failed to pull centralized transaction records from backend schemas.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await API.put(`/orders/admin/${id}`, { status });
      // Inline state transformation logic avoiding complete screen flashes for minor modifications
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === id ? { ...order, status } : order
        )
      );
    } catch (error) {
      console.error("STATUS_MUTATION_EXCEPTION:", error);
      alert("Status mutation handshake rejected by upstream database.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="admin-viewport">
      {/* Root Operational Control Header */}
      <header className="admin-dashboard-header">
        <div className="header-meta-block">
          <div className="admin-badge">
            <ShieldAlert size={14} /> <span>Root Console</span>
          </div>
          <h1 className="admin-title">System Order Registry</h1>
          <p className="admin-subtitle">Monitor transaction clusters, manage workflows, and override fulfillment lifecycles</p>
        </div>
        <button onClick={fetchOrders} className="admin-refresh-action-btn" disabled={isLoading}>
          <RefreshCw size={14} className={isLoading ? "spin-loop" : ""} /> <span>Resync Logs</span>
        </button>
      </header>

      {/* Exception Fallback Bounds */}
      {errorMessage && (
        <div className="admin-status-panel panel-error">
          <AlertCircle size={24} />
          <p>{errorMessage}</p>
          <button onClick={fetchOrders} className="retry-action-btn">Re-initialize Connection</button>
        </div>
      )}

      {/* Skeleton Feed Tracker placeholders */}
      {isLoading && !errorMessage && (
        <div className="admin-logs-grid">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="skeleton-admin-card flash-pulse">
              <div className="skeleton-bar title" />
              <div className="skeleton-bar text" />
              <div className="skeleton-grid-placeholder" />
            </div>
          ))}
        </div>
      )}

      {/* Database Empty Edge Cases Fallback */}
      {!isLoading && !errorMessage && orders.length === 0 && (
        <div className="admin-status-panel panel-empty">
          <Layers size={32} />
          <h3>System Ledger Vacant</h3>
          <p>No transactions have crossed the application platform router context yet.</p>
        </div>
      )}

      {/* Main Order Registry Grid Framework */}
      {!isLoading && !errorMessage && orders.length > 0 && (
        <div className="admin-logs-grid">
          {orders.map((order) => {
            const statusKey = (order.status || "Pending").toLowerCase();
            const isCurrentlyUpdating = updatingId === order._id;

            return (
              <section key={order._id} className={`admin-order-log-card ${isCurrentlyUpdating ? "log-locked" : ""}`}>
                
                {/* Top Section User Context Identities */}
                <div className="log-card-header">
                  <div className="user-profile-identity-block">
                    <div className="avatar-placeholder-node">
                      <User size={16} />
                    </div>
                    <div className="profile-identity-strings">
                      <h3 className="customer-name-string">{order.user?.name || "Anonymous Principal"}</h3>
                      <div className="customer-email-row">
                        <Mail size={12} />
                        <span>{order.user?.email || "no-session-email@network.com"}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Ledger Hash Code ID Tag */}
                  <span className="log-hash-tag" title={order._id}>ID: {order._id.slice(-8)}</span>
                </div>

                {/* Grid Mapping Metadata Layer Matrices */}
                <div className="log-metrics-matrix-grid">
                  <div className="metric-box-node">
                    <span className="metric-box-label">Invoiced Capital</span>
                    <div className="metric-box-value price-text-emphasis">
                      <DollarSign size={14} />
                      <span>{Number(order.totalPrice).toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  <div className="metric-box-node">
                    <span className="metric-box-label">Payment Security State</span>
                    <div className={`metric-box-value status-indicator-inline ${order.isPaid ? "text-emerald" : "text-amber"}`}>
                      {order.isPaid ? "Settled / Paid" : "Unsettled Balance"}
                    </div>
                  </div>
                </div>

                {/* Nested Manifest Items Box Layout */}
                {order.orderItems && order.orderItems.length > 0 && (
                  <div className="log-manifest-items-area">
                    <h4 className="manifest-area-title">
                      <Package size={12} /> Package Manifest Allocation
                    </h4>
                    <div className="manifest-items-scroller-box">
                      {order.orderItems.map((item, index) => (
                        <div key={index} className="manifest-item-line-node">
                          <span className="item-string-identity">{item.name}</span>
                          <span className="item-multiplier-tag">× {item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Action Section Controls Bar Overrides */}
                <div className="log-card-actions-footer">
                  <div className="status-selection-dropdown-wrapper">
                    <label className="dropdown-inline-label">Fulfillment Phase:</label>
                    <select
                      value={order.status || "Pending"}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className={`admin-native-select-override select-theme-${statusKey}`}
                      disabled={isCurrentlyUpdating}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                  
                  {/* Micro-state Activity Feedback Loading loop indicator */}
                  {isCurrentlyUpdating && (
                    <div className="line-item-loader-row">
                      <RefreshCw size={12} className="spin-loop" />
                      <span>Syncing...</span>
                    </div>
                  )}
                </div>

              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;