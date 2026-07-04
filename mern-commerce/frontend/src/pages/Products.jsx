import { useEffect, useState, useContext } from "react";
import { Search, ShoppingCart, AlertTriangle, Layers, Info } from "lucide-react";
import API from "../services/api";
import { CartContext } from "../context/CartContext";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (error) {
      console.error("PRODUCT_FETCH_EXCEPTION:", error);
      setErrorMessage("Could not recover product catalogue inventory. Please attempt refreshing.");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="catalog-viewport">
      {/* Top Marketplace Context Header */}
      <header className="catalog-header">
        <div className="header-meta">
          <h1 className="catalog-title">Product Ecosystem</h1>
          <p className="catalog-subtitle">Explore premium high-performance nodes and services</p>
        </div>

        {/* High Fidelity Search Module */}
        <div className="search-bar-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input-field"
            placeholder="Filter nodes by identifier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <span className="search-counter-badge">
              {filteredProducts.length} Match{filteredProducts.length !== 1 && "es"}
            </span>
          )}
        </div>
      </header>

      {/* Exception Fallback Boundary State */}
      {errorMessage && (
        <div className="catalog-status-panel panel-error">
          <AlertTriangle size={24} />
          <p>{errorMessage}</p>
          <button onClick={fetchProducts} className="retry-action-btn">Re-initialize Sync</button>
        </div>
      )}

      {/* Skeleton Loading State Placeholder */}
      {isLoading && !errorMessage && (
        <div className="catalog-grid-layout">
          {[...Array(8)].map((_, idx) => (
            <div key={idx} className="skeleton-card-container">
              <div className="skeleton-image-node flash-pulse" />
              <div className="skeleton-text-line block-title flash-pulse" />
              <div className="skeleton-text-line block-desc flash-pulse" />
              <div className="skeleton-footer-flex">
                <div className="skeleton-text-line block-price flash-pulse" />
                <div className="skeleton-button-node flash-pulse" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty Search Query / No Data Fallback State */}
      {!isLoading && !errorMessage && filteredProducts.length === 0 && (
        <div className="catalog-status-panel panel-empty">
          <Layers size={32} />
          <h3>No Operational Assets Located</h3>
          <p>No records align with the queried structural string identity "{search}"</p>
          {search && <button onClick={() => setSearch("")} className="retry-action-btn">Clear Filter Space</button>}
        </div>
      )}

      {/* Render Active Cards Grid Layout */}
      {!isLoading && !errorMessage && filteredProducts.length > 0 && (
        <div className="catalog-grid-layout">
          {filteredProducts.map((product) => {
            const isOutOfStock = product.stock <= 0;
            const isCriticalStock = product.stock > 0 && product.stock <= 5;

            return (
              <article key={product._id} className={`product-card-node ${isOutOfStock ? "node-exhausted" : ""}`}>
                {/* Visual Imagery Canvas Container */}
                <div className="card-media-wrapper">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="product-image-element" loading="lazy" />
                  ) : (
                    <div className="image-missing-placeholder">Image Asset Offline</div>
                  )}
                  {isOutOfStock && <div className="media-overlay-badge state-depleted">Depleted</div>}
                  {isCriticalStock && <div className="media-overlay-badge state-critical">Low Reserve</div>}
                </div>

                {/* Core Descriptive Text Context */}
                <div className="card-content-block">
                  <h3 className="product-item-title" title={product.name}>{product.name}</h3>
                  <p className="product-item-description">{product.description || "No metadata provisioned for this asset instance context specifications."}</p>
                  
                  {/* Dynamic Stock Indicator Layout */}
                  <div className="stock-metric-row">
                    <div className={`stock-status-bullet ${isOutOfStock ? "bullet-red" : isCriticalStock ? "bullet-amber" : "bullet-green"}`} />
                    <span className="stock-status-text">
                      {isOutOfStock ? "Depleted" : isCriticalStock ? `Only ${product.stock} units remain` : "Operational / In Stock"}
                    </span>
                  </div>
                </div>

                {/* Execution Footer Action Control Rows */}
                <div className="card-action-footer">
                  <div className="price-tag-display">
                    <span className="currency-symbol">₹</span>
                    <span className="price-value">{Number(product.price).toLocaleString("en-IN")}</span>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="add-to-cart-action-btn"
                    disabled={isOutOfStock}
                  >
                    <ShoppingCart size={16} />
                    <span>{isOutOfStock ? "Sold Out" : "Provision"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Products;