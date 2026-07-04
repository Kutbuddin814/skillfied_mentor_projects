import { Link, useNavigate, useLocation } from "react-router-dom";
import { Terminal, PlusCircle, User, ShieldAlert, LogOut } from "lucide-react";
import API from "../services/api";
import NotificationBell from "./NotificationBell";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    try {
      await API.post(
        "/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
    } catch (err) {
      console.error("Logout trace error:", err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Core Vector Branding Brandmark */}
        <div className="navbar-brand">
          <Link to="/home" className="brand-link">
            <div className="brand-logo-wrapper">
              <Terminal size={20} />
            </div>
            <span className="brand-text">DiscussHub</span>
          </Link>
        </div>

        {/* Unified Application Interaction Infrastructure */}
        <nav className="navbar-actions-panel">
          {/* Notification Engine Slot */}
          <div className="action-slot-wrapper">
            <NotificationBell />
          </div>

          {/* Contextual Workspace Execution Targets */}
          <Link
            to="/create-thread"
            className={`nav-action-link primary-cta-btn ${
              isActive("/create-thread") ? "cta-active" : ""
            }`}
          >
            <PlusCircle size={16} />
            <span>Ask Question</span>
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className={`nav-action-link privilege-admin-btn ${
                isActive("/admin") ? "admin-active" : ""
              }`}
            >
              <ShieldAlert size={16} />
              <span>Admin</span>
            </Link>
          )}

          <Link
            to="/profile"
            className={`nav-action-link identity-profile-btn ${
              isActive("/profile") ? "profile-active" : ""
            }`}
          >
            <div className="nav-avatar-circle">
              {(user?.name || "P").charAt(0).toUpperCase()}
            </div>
            <span className="nav-profile-name">{user?.name || "Profile"}</span>
          </Link>

          <button onClick={handleLogout} className="nav-action-btn destructive-logout-btn">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;