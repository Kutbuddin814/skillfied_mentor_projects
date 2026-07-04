import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PenSquare,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Rocket
} from "lucide-react";

import API from "../services/api";
import "../styles/CreateBlog.css";

function CreateBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Custom Creative Toast State System
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const triggerToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await API.post(
        "/blogs",
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      triggerToast("Your thoughts have hit the feed!", "success");

      setTimeout(() => {
        navigate("/home");
      }, 1200);

    } catch (error) {
      console.error(error);
      triggerToast("Failed to beam data to the server.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      {/* GLOBAL HUD FEEDBACK TOAST */}
      <div className={`toast-popup ${toast.show ? "show" : ""} ${toast.type}`}>
        {toast.type === "success" ? <CheckCircle2 className="toast-icon" size={18} /> : <XCircle className="toast-icon" size={18} />}
        <span>{toast.message}</span>
      </div>

      <div className="create-card">
        <button
          className="back-btn"
          onClick={() => navigate("/home")}
          disabled={loading}
        >
          <ArrowLeft size={18} />
          <span>Return to Feed</span>
        </button>

        <div className="create-header">
          <div className="create-icon-wrapper">
            <div className="icon-glow-orb"></div>
            <div className="create-icon">
              <PenSquare size={22} />
            </div>
          </div>

          <div className="title-block">
            <h1>Craft New <span className="title-gradient">Column</span></h1>
            <p>Compose, code, and deploy your thoughts to the community hub.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label htmlFor="blog-title">Blog Title</label>
            <div className="input-input-wrapper">
              <input
                id="blog-title"
                type="text"
                placeholder="Give your masterpiece an iconic headline..."
                required
                disabled={loading}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="input-glow-line"></div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="blog-content">Blog Body Markdown</label>
            <div className="input-input-wrapper">
              <textarea
                id="blog-content"
                rows="12"
                placeholder="Unleash your architectural write-ups, deep thoughts, or daily technical logs here..."
                required
                disabled={loading}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="input-glow-line"></div>
            </div>
          </div>

          <div className="form-action-strip">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/home")}
              disabled={loading}
            >
              Discard
            </button>

            <button
              type="submit"
              className="publish-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" size={18} />
                  <span>Publishing to cluster...</span>
                </>
              ) : (
                <>
                  <span>Publish Column</span>
                  <Rocket size={16} className="rocket-icon" />
                </>
              )}
              <div className="publish-btn-shine"></div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;