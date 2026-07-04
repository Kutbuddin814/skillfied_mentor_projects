import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  User as UserIcon, 
  Mail, 
  LogOut, 
  ShieldCheck, 
  Activity, 
  Clock, 
  Loader2,
  Bell
} from "lucide-react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/");
          return;
        }

        const res = await API.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Simulating an elegant micro-delay to let animations settle beautifully
        setTimeout(() => {
          setUser(res.data);
        }, 600);

      } catch (error) {
        console.log(error);
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await API.post("/logout");
    } catch (error) {
      console.log("Logout route handled safely:", error);
    } finally {
      localStorage.removeItem("token");
      setTimeout(() => {
        navigate("/");
      }, 800);
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* 1. SIDEBAR NAVIGATION PANEL */}
      <aside className="db-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <ShieldCheck size={22} color="#ffffff" />
          </div>
          <span className="brand-name">SecureApp</span>
        </div>

        <nav className="sidebar-menu">
          <div className="menu-item active">
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </div>
        </nav>

        <div className="sidebar-footer">
          <button 
            onClick={handleLogout} 
            className={`logout-action-btn ${isLoggingOut ? "btn-disabled" : ""}`}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? (
              <Loader2 className="spinner-rotation" size={18} />
            ) : (
              <LogOut size={18} />
            )}
            <span>{isLoggingOut ? "Ending Session..." : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN INTERFACE CONTENT */}
      <main className="db-main-content">
        {/* Top Navbar Header */}
        <header className="content-navbar">
          <div className="page-context">
            <h1>Workspace Overview</h1>
            <p>Real-time system telemetry and access controls</p>
          </div>
          <div className="navbar-actions">
            <button className="icon-badge-btn" aria-label="Notifications">
              <Bell size={18} color="#64748b" />
              <span className="notification-dot"></span>
            </button>
            <div className="avatar-placeholder">
              {user ? user.name.charAt(0).toUpperCase() : "?"}
            </div>
          </div>
        </header>

        {/* Dynamic State Switching Content Area */}
        <div className="content-scroller">
          {user ? (
            <div className="dashboard-view animate-fade-slide">
              
              {/* Profile Overview Card */}
              <div className="profile-identity-card">
                <div className="identity-flex">
                  <div className="identity-avatar">
                    <UserIcon size={32} color="#2563eb" />
                  </div>
                  <div className="identity-details">
                    <h2>{user.name}</h2>
                    <div className="email-row">
                      <Mail size={14} color="#94a3b8" />
                      <span>{user.email}</span>
                    </div>
                  </div>
                </div>
                <div className="account-badge">
                  <span className="pulse-indicator"></span>
                  Active Premium Session
                </div>
              </div>

              {/* Grid-based Analytics Cards */}
              <div className="analytics-grid">
                <div className="stat-metric-card">
                  <div className="metric-header">
                    <span className="metric-title">Security State</span>
                    <div className="metric-icon green">
                      <ShieldCheck size={16} color="#16a34a" />
                    </div>
                  </div>
                  <div className="metric-value">Verified</div>
                  <p className="metric-footer">Token valid & secured</p>
                </div>

                <div className="stat-metric-card">
                  <div className="metric-header">
                    <span className="metric-title">API Operations</span>
                    <div className="metric-icon purple">
                      <Activity size={16} color="#7c3aed" />
                    </div>
                  </div>
                  <div className="metric-value">Operational</div>
                  <p className="metric-footer">Latency 24ms</p>
                </div>

                <div className="stat-metric-card">
                  <div className="metric-header">
                    <span className="metric-title">Access Window</span>
                    <div className="metric-icon blue">
                      <Clock size={16} color="#2563eb" />
                    </div>
                  </div>
                  <div className="metric-value">Active</div>
                  <p className="metric-footer">Auto-renews dynamically</p>
                </div>
              </div>

            </div>
          ) : (
            /* Premium UI Skeleton Loader State */
            <div className="dashboard-skeleton">
              <div className="skeleton-element banner-skeleton gray-pulse"></div>
              <div className="skeleton-grid">
                <div className="skeleton-element card-skeleton gray-pulse"></div>
                <div className="skeleton-element card-skeleton gray-pulse"></div>
                <div className="skeleton-element card-skeleton gray-pulse"></div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;