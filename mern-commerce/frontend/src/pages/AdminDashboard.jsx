import { useEffect, useState } from "react";
import { PlusCircle, Edit3, Trash2, FolderPlus, Layers, PackagePlus, Image, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (error) {
      console.error("CATALOG_SYNC_EXCEPTION:", error);
      triggerNotification("Failed to reconcile central product datastore variables.", true);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerNotification = (msg, errorState = false) => {
    setStatusMsg(msg);
    setIsError(errorState);
    setTimeout(() => setStatusMsg(""), 3500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category || "",
      image: product.image || "",
      stock: product.stock || "",
    });
    // Autoscroll interface on localized mobile viewports to prioritize input workflow visibility
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditingMode = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", price: "", category: "", image: "", stock: "" });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, formData);
        triggerNotification(`Asset specification changes for "${formData.name}" committed successfully.`);
        setEditingId(null);
      } else {
        await API.post("/products", formData);
        triggerNotification(`New system catalog node item "${formData.name}" initialized.`);
      }

      setFormData({ name: "", description: "", price: "", category: "", image: "", stock: "" });
      fetchProducts();
    } catch (error) {
      console.error("FORM_MUTATION_HANDSHAKE_ERR:", error);
      triggerNotification(error.response?.data?.message || "Data commit request rejected by system core schemas.", true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteProduct = async (id, productName) => {
    if (!window.confirm(`Confirm terminal removal authorization for asset: "${productName}"?`)) return;
    setDeletingId(id);

    try {
      await API.delete(`/products/${id}`);
      triggerNotification(`Product catalog node reference "${productName}" deleted.`);
      fetchProducts();
    } catch (error) {
      console.error("DESTRUCTIVE_MUTATION_EXCEPTION:", error);
      triggerNotification("Destructive database deletion pipeline aborted by system constraint.", true);
      setDeletingId(null);
    }
  };

  return (
    <div className="dashboard-viewport">
      {/* Toast Overlay Notification Module Layout */}
      {statusMsg && (
        <div className={`toast-notification ${isError ? "toast-error" : "toast-success"}`}>
          {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span className="toast-text">{statusMsg}</span>
        </div>
      )}

      {/* Primary Dashboard Layout Branding Area Header */}
      <header className="dashboard-main-header">
        <div className="header-meta-group">
          <h1 className="dashboard-title">Central Inventory Node</h1>
          <p className="dashboard-subtitle">Control item schemas, adjust allocations, and configure data vectors</p>
        </div>
      </header>

      {/* Main Structural Twin Grid Column Splits Panels Workspace */}
      <div className="dashboard-split-workspace">
        
        {/* Left Column Panel Workspace: Parameter Manipulation Form Console */}
        <section className="form-console-container">
          <div className="sticky-console-wrapper">
            <div className="console-card-header">
              <div className="console-icon-marker">
                {editingId ? <Edit3 size={18} /> : <FolderPlus size={18} />}
              </div>
              <div className="console-header-strings">
                <h2 className="console-title">{editingId ? "Modify Asset Record" : "Register Catalog Node"}</h2>
                <p className="console-subtitle">{editingId ? "Rewrite active data token fields" : "Inject new parameter block mapping listings"}</p>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="console-input-form" noValidate>
              <div className="form-input-group">
                <label className="field-label">Asset Identity Title</label>
                <input type="text" name="name" className="field-input" placeholder="e.g., Quantum Edge Instance" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="form-input-group">
                <label className="field-label">Resource Metadata Context Description</label>
                <textarea name="description" className="field-input field-textarea" placeholder="Provision full system specs details context..." value={formData.description} onChange={handleChange} required />
              </div>

              <div className="form-dual-input-row">
                <div className="form-input-group">
                  <label className="field-label">Unit Value (INR)</label>
                  <input type="number" name="price" className="field-input" placeholder="₹ Value" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="form-input-group">
                  <label className="field-label">Reserve Stock Pool</label>
                  <input type="number" name="stock" className="field-input" placeholder="Units available" value={formData.stock} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-input-group">
                <label className="field-label">Asset Structural Category</label>
                <input type="text" name="category" className="field-input" placeholder="e.g., Compute, Storage, Core" value={formData.category} onChange={handleChange} required />
              </div>

              <div className="form-input-group">
                <label className="field-label">Remote Network Image Reference URL</label>
                <input type="text" name="image" className="field-input" placeholder="https://assets.network.com/media/node.png" value={formData.image} onChange={handleChange} required />
              </div>

              {/* Dynamic live image lookahead thumbnail placeholder verification engine */}
              {formData.image && /^https?:\/\/.+/i.test(formData.image) && (
                <div className="live-thumbnail-preview-panel">
                  <span className="preview-indicator-label">Asset Canvas Verification Lookup:</span>
                  <img src={formData.image} alt="Live verification feed online" className="thumbnail-preview-img" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
              )}

              {/* Console Form Control Execution Row buttons */}
              <div className="console-action-buttons-row">
                {editingId && (
                  <button type="button" onClick={cancelEditingMode} className="console-btn btn-secondary-dim">
                    Cancel Override
                  </button>
                )}
                <button type="submit" className={`console-btn ${editingId ? "btn-modifier-purple" : "btn-primary-emerald"}`} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="btn-loading-flex"><RefreshCw size={14} className="spin-loop" /> Syncing Core...</span>
                  ) : editingId ? (
                    <>
                      <Edit3 size={16} /> <span>Commit Modifications</span>
                    </>
                  ) : (
                    <>
                      <PlusCircle size={16} /> <span>Initialize Node Listing</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Right Column Panel Workspace: Live Operational Database Record Rows Feed */}
        <section className="inventory-management-feed">
          <div className="feed-header-bar">
            <h2 className="feed-header-title">Staged Registry Logs</h2>
            <span className="feed-counter-badge">{products.length} Node{products.length !== 1 && "s"} Online</span>
          </div>

          {/* Skeleton Load Shifters mapping states trackers */}
          {isLoading && (
            <div className="feed-records-flow-stack">
              {[...Array(4)].map((_, idx) => (
                <div key={idx} className="skeleton-record-row flash-pulse" />
              ))}
            </div>
          )}

          {/* Empty Table Storage Fallbacks layouts boundary states */}
          {!isLoading && products.length === 0 && (
            <div className="feed-empty-panel-fallback">
              <Layers size={36} />
              <h3>Catalogue Database Depleted</h3>
              <p>No operational resource listings are active within this server network cluster infrastructure environment zone.</p>
            </div>
          )}

          {/* Active Inventory Log List Item Rows mapping blocks */}
          {!isLoading && products.length > 0 && (
            <div className="feed-records-flow-stack">
              {products.map((product) => {
                const isItemDeleting = deletingId === product._id;
                const isItemCurrentlyEditing = editingId === product._id;

                return (
                  <article key={product._id} className={`inventory-record-item-row 
                    ${isItemDeleting ? "row-locked-destructive" : ""} 
                    ${isItemCurrentlyEditing ? "row-locked-editing" : ""}`}
                  >
                    {/* Record Micro-Thumb Viewport layout context box */}
                    <div className="record-visual-thumbnail-frame">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="thumbnail-frame-img" loading="lazy" />
                      ) : (
                        <Image size={16} className="missing-frame-fallback-icon" />
                      )}
                    </div>

                    {/* Meta String Descriptions values data cell */}
                    <div className="record-textual-meta-cell">
                      <div className="meta-identity-header">
                        <h3 className="record-item-name" title={product.name}>{product.name}</h3>
                        <span className="record-category-badge">{product.category || "General"}</span>
                      </div>
                      <div className="meta-metrics-matrix-subrow">
                        <span className="subrow-metric-item font-price-color">₹{Number(product.price).toLocaleString("en-IN")}</span>
                        <span className="subrow-metrics-divider">•</span>
                        <span className={`subrow-metric-item ${product.stock <= 0 ? "stock-exhausted" : "stock-operational"}`}>
                          Reserve Count: {product.stock || 0} Units
                        </span>
                      </div>
                    </div>

                    {/* Operational Management Action Toggles Clustered Box */}
                    <div className="record-actions-cluster-toolbox">
                      <button onClick={() => editProduct(product)} className="toolbox-action-btn tool-edit" title="Modify current dataset reference parameters" disabled={isItemCurrentlyEditing || isItemDeleting}>
                        <Edit3 size={15} />
                      </button>
                      <button onClick={() => deleteProduct(product._id, product.name)} className="toolbox-action-btn tool-delete" title="Purge database entry permanent tracking records logs" disabled={isItemDeleting}>
                        {isItemDeleting ? <RefreshCw size={15} className="spin-loop" /> : <Trash2 size={15} />}
                      </button>
                    </div>

                  </article>
                );
              })}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default AdminDashboard;