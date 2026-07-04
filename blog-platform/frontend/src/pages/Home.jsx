import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PenSquare,
  LogOut,
  User,
  Loader2,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Calendar,
  Sparkles,
} from "lucide-react";

import API from "../services/api";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  // Core States
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // UX Feedback States
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleting, setIsDeleting] = useState(null);

  // Custom Toast State
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // Custom Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState({
    show: false,
    blogId: null,
    blogTitle: "",
  });

  const triggerToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recent";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  // FETCH PROFILE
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

        setUser(res.data);
      } catch (error) {
        console.error(error);
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchProfile();
  }, [navigate]);

  // FETCH BLOGS
  const fetchBlogs = async () => {
    setIsLoadingBlogs(true);
    try {
      const { data } = await API.get(
        `/blogs?page=${page}&search=${search}`
      );
      setBlogs(data.blogs || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error(error);
      triggerToast("Failed to fetch blogs.", "error");
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page, search]);

  // LOGOUT
  const handleLogout = () => {
    setIsLoggingOut(true);
    localStorage.removeItem("token");
    triggerToast("Logged out successfully", "success");
    setTimeout(() => {
      navigate("/");
    }, 900);
  };

  const requestDelete = (e, blogId, blogTitle) => {
    e.stopPropagation();
    setConfirmModal({
      show: true,
      blogId,
      blogTitle,
    });
  };

  const executeDelete = async () => {
    const targetId = confirmModal.blogId;
    setConfirmModal({ show: false, blogId: null, blogTitle: "" });
    setIsDeleting(targetId);

    try {
      await API.delete(`/blogs/${targetId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      
      triggerToast("Blog deleted successfully!", "success");
      
      if (blogs.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        fetchBlogs();
      }
    } catch (error) {
      console.error(error);
      triggerToast("Could not delete the blog. Please try again.", "error");
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="home-wrapper">
      {/* GLOBAL TOAST POPUP */}
      <div className={`toast-popup ${toast.show ? "show" : ""} ${toast.type}`}>
        {toast.type === "success" ? <CheckCircle2 className="toast-icon" size={18} /> : <XCircle className="toast-icon" size={18} />}
        <span>{toast.message}</span>
      </div>

      {/* CUSTOM CONFIRMATION MODAL */}
      {confirmModal.show && (
        <div className="modal-backdrop">
          <div className="confirm-modal animate-modal">
            <div className="modal-icon-warn">
              <AlertTriangle size={28} />
            </div>
            <h3>Delete this blog?</h3>
            <p>
              Are you sure you want to delete <strong>"{confirmModal.blogTitle}"</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button 
                className="cancel-modal-btn" 
                onClick={() => setConfirmModal({ show: false, blogId: null, blogTitle: "" })}
              >
                Cancel
              </button>
              <button className="confirm-modal-btn" onClick={executeDelete}>
                Delete Entirely
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo-area">
          <div className="logo-glow-orb"></div>
          <div className="logo">BlogSpace</div>
        </div>

        <button
          className="create-btn"
          onClick={() => navigate("/create-blog")}
        >
          <PenSquare size={18} className="btn-icon" />
          <span>Create Blog</span>
          <Sparkles size={14} className="sparkle-badge" />
        </button>

        <button
          className="logout-btn"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? (
            <>
              <Loader2 className="spin" size={18} />
              <span>Logging Out...</span>
            </>
          ) : (
            <>
              <LogOut size={18} />
              <span>Logout</span>
            </>
          )}
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="welcome-text-holder">
            <h1>Welcome back{user && <span className="user-gradient">{`, ${user.name}`}</span>}</h1>
            <p>Explore recent blogs from the community updates</p>
          </div>
          <div className="user-avatar-wrapper">
            <div className="user-avatar">
              <User size={20} />
            </div>
            {user && <span className="avatar-status-badge"></span>}
          </div>
        </div>

        {/* BLOG SECTION */}
        <div className="blogs-section">
          {/* SEARCH BOX */}
          <div className="search-box-wrapper">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              className="search-input"
              placeholder="Search through records, titles, or tags..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            <div className="search-input-glow"></div>
          </div>

          <div className="section-header-row">
            <h2 className="section-title">Recent Feed</h2>
            <div className="section-title-underline"></div>
          </div>

          {/* SKELETON LOADER OR GRID LAYOUT */}
          {isLoadingBlogs ? (
            <div className="blogs-grid">
              {[1, 2, 3].map((n) => (
                <div className="blog-card skeleton-card" key={n}>
                  <div className="skeleton-title"></div>
                  <div className="skeleton-line"></div>
                  <div className="skeleton-line short"></div>
                  <div className="skeleton-footer"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="blogs-grid">
              {blogs.length > 0 ? (
                blogs.map((blog, idx) => (
                  <div 
                    className="blog-card" 
                    key={blog._id}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <div className="blog-card-glow-border"></div>
                    <div className="blog-header-meta">
                      <h3>{blog.title}</h3>
                      {user && user._id === blog.author?._id && (
                        <button
                          className="delete-action-btn"
                          onClick={(e) => requestDelete(e, blog._id, blog.title)}
                          disabled={isDeleting === blog._id}
                          title="Delete Blog"
                        >
                          {isDeleting === blog._id ? (
                            <Loader2 className="spin" size={16} />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      )}
                    </div>

                    <p className="blog-snippet-text">
                      {blog.content.length > 120
                        ? `${blog.content.substring(0, 120)}...`
                        : blog.content}
                    </p>

                    <div className="blog-footer">
                      <div className="author-meta-info">
                        <span className="author-name">
                          {blog.author?.name || "Anonymous"}
                        </span>
                        <span className="meta-divider">•</span>
                        <span className="blog-date-stamp">
                          <Calendar size={12} className="meta-icon" />
                          {formatDate(blog.createdAt || blog.date)}
                        </span>
                      </div>

                      <button
                        className="read-btn"
                        onClick={() => navigate(`/blog/${blog._id}`)}
                      >
                        <span>Read More</span>
                        <div className="read-btn-slide"></div>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state animate-fade">
                  <div className="empty-state-visual">✕</div>
                  <p>No creative columns matched your selection filter.</p>
                </div>
              )}
            </div>
          )}

          {/* PAGINATION */}
          {!isLoadingBlogs && blogs.length > 0 && (
            <div className="pagination">
              <button
                className="pag-btn"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>

              <span className="page-indicator">
                Page <strong className="active-page-num">{page}</strong> of {totalPages}
              </span>

              <button
                className="pag-btn"
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;