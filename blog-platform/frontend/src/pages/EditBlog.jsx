import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Loader2,
  CheckCircle2,
  XCircle,
  Save
} from "lucide-react";

import API from "../services/api";
import "../styles/EditBlog.css";

function EditBlog() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Core Data States
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Loading & Action Process States
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Unified Toast State System
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setIsInitialLoading(true);
        const res = await API.get(`/blogs/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (error) {
        console.error(error);
        triggerToast("Failed to fetch blog workspace configurations.", "error");
      } finally {
        setIsInitialLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const triggerToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (isUpdating) return;

    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");

      await API.put(
        `/blogs/${id}`,
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      triggerToast("Changes synchronized across nodes!", "success");

      setTimeout(() => {
        navigate(`/blog/${id}`);
      }, 1000);

    } catch (error) {
      console.error(error);
      triggerToast("Failed to update space data logs.", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="edit-page">
      {/* GLOBAL HUD FEEDBACK TOAST */}
      <div className={`toast-popup ${toast.show ? "show" : ""} ${toast.type}`}>
        {toast.type === "success" ? <CheckCircle2 className="toast-icon" size={18} /> : <XCircle className="toast-icon" size={18} />}
        <span>{toast.message}</span>
      </div>

      <div className="edit-card">
        <button
          className="back-btn"
          onClick={() => navigate(-1)} 
          disabled={isUpdating}
        >
          <ArrowLeft size={18} />
          <span>Return Context</span>
        </button>

        <div className="edit-header">
          <div className="edit-icon-wrapper">
            <div className="icon-glow-orb"></div>
            <div className="edit-icon">
              <Pencil size={22} />
            </div>
          </div>
          <div className="title-block">
            <h1>Modify <span className="title-gradient">Workspace</span></h1>
            <p>Revamp layout segments, fix bugs, or extend structural records.</p>
          </div>
        </div>

        {/* SKELETON PLACEHOLDER LOADER FOR INITIAL GET VALUE REQUESTS */}
        {isInitialLoading ? (
          <div className="skeleton-form-wrapper">
            <div className="skeleton-field label"></div>
            <div className="skeleton-field input"></div>
            <div className="skeleton-field label additional"></div>
            <div className="skeleton-field textarea"></div>
            <div className="skeleton-field button"></div>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="edit-form">
            <div className="form-group">
              <label htmlFor="blog-title">Blog Title</label>
              <div className="input-input-wrapper">
                <input
                  id="blog-title"
                  type="text"
                  placeholder="Give your masterpiece an iconic title..."
                  value={title}
                  required
                  disabled={isUpdating}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <div className="input-glow-line"></div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="blog-content">Blog Content</label>
              <div className="input-input-wrapper">
                <textarea
                  id="blog-content"
                  rows="12"
                  placeholder="Write your story details here..."
                  value={content}
                  required
                  disabled={isUpdating}
                  onChange={(e) => setContent(e.target.value)}
                />
                <div className="input-glow-line"></div>
              </div>
            </div>

            <div className="form-actions-row">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate(-1)}
                disabled={isUpdating}
              >
                Discard
              </button>
              
              <button
                type="submit"
                className="update-btn"
                disabled={isUpdating}
              >
                {isUpdating ? (
                  <>
                    <Loader2 className="spin" size={18} />
                    <span>Synchronizing variables...</span>
                  </>
                ) : (
                  <>
                    <span>Commit Updates</span>
                    <Save size={16} className="save-icon" />
                  </>
                )}
                <div className="update-btn-shine"></div>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditBlog;