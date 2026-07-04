import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Trash2,
  Edit3,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  Layers,
} from "lucide-react";

import API from "../services/api";
import "../styles/BlogDetails.css";

function BlogDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const userId = localStorage.getItem("userId");

  // Core Data States
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  // Loading/UX Process States
  const [isBlogLoading, setIsBlogLoading] = useState(true);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [deletingCommentId, setDeletingCommentId] = useState(null);

  // Popup & Modal Notification States
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const [confirmModal, setConfirmModal] = useState({
    show: false,
    type: null, // 'blog' or 'comment'
    targetId: null,
  });

  useEffect(() => {
    const initializeData = async () => {
      setIsBlogLoading(true);
      await Promise.all([fetchBlog(), fetchComments()]);
      setIsBlogLoading(false);
    };
    initializeData();
  }, [id]);

  const triggerToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3000);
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

  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blogs/${id}`);
      setBlog(res.data);
    } catch (error) {
      console.error(error);
      triggerToast("Error opening this blog post.", "error");
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const promptDelete = (type, targetId = null) => {
    setConfirmModal({ show: true, type, targetId });
  };

  const handleConfirmedDelete = () => {
    if (confirmModal.type === "blog") {
      executeBlogDelete();
    } else if (confirmModal.type === "comment") {
      executeCommentDelete(confirmModal.targetId);
    }
  };

  const executeBlogDelete = async () => {
    setConfirmModal({ show: false, type: null, targetId: null });
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/blogs/${blog._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      triggerToast("Blog deleted successfully!");
      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      console.error(error);
      triggerToast("Failed to delete the blog post.", "error");
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      const token = localStorage.getItem("token");
      await API.post(
        "/comments",
        { text: commentText, blogId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCommentText("");
      triggerToast("Comment deployed to feed!", "success");
      await fetchComments();
    } catch (error) {
      console.error(error);
      triggerToast("Could not post comment.", "error");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const executeCommentDelete = async (commentId) => {
    setConfirmModal({ show: false, type: null, targetId: null });
    setDeletingCommentId(commentId);
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      triggerToast("Comment entry terminated.", "success");
      await fetchComments();
    } catch (error) {
      console.error(error);
      triggerToast("Could not remove comment.", "error");
    } finally {
      setDeletingCommentId(null);
    }
  };

  if (isBlogLoading) {
    return (
      <div className="loading-page">
        <div className="loader-element">
          <Loader2 className="spin path-purple" size={44} />
          <p>Decrypting storage clusters...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="loading-page">
        <div className="error-state-card">
          <div className="error-visual">✕</div>
          <h2>Document Cluster Missing</h2>
          <p>The specified resource route has shifted or been erased entirely.</p>
          <button className="back-btn back-btn-accent" onClick={() => navigate("/home")}>
            <ArrowLeft size={18} /> <span>Return to Base</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      {/* GLOBAL HUD FEEDBACK TOAST */}
      <div className={`toast-popup ${toast.show ? "show" : ""} ${toast.type}`}>
        {toast.type === "success" ? <CheckCircle2 className="toast-icon" size={18} /> : <XCircle className="toast-icon" size={18} />}
        <span>{toast.message}</span>
      </div>

      {/* CUSTOM DIALOG MODAL */}
      {confirmModal.show && (
        <div className="modal-backdrop">
          <div className="confirm-modal animate-pop">
            <div className="modal-icon-warn">
              <AlertTriangle size={26} />
            </div>
            <h3>Terminate entry logs?</h3>
            <p>
              Are you sure you want to proceed with deleting this{" "}
              <strong>{confirmModal.type}</strong>? This workflow is definitive and irreversible.
            </p>
            <div className="modal-actions">
              <button
                className="cancel-modal-btn"
                onClick={() => setConfirmModal({ show: false, type: null, targetId: null })}
              >
                Cancel
              </button>
              <button className="confirm-modal-btn" onClick={handleConfirmedDelete}>
                Confirm Drop
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="details-card">
        {/* TOP BAR ACTION STRIP */}
        <div className="details-header-nav">
          <button className="back-btn" onClick={() => navigate("/home")}>
            <ArrowLeft size={18} />
            <span>Explorer</span>
          </button>

          {blog.author?._id === userId && (
            <div className="action-buttons">
              <button
                className="edit-btn"
                onClick={() => navigate(`/edit-blog/${blog._id}`)}
              >
                <Edit3 size={14} /> <span>Modify</span>
              </button>
              <button className="delete-btn" onClick={() => promptDelete("blog")}>
                <Trash2 size={14} /> <span>Erase</span>
              </button>
            </div>
          )}
        </div>

        {/* PRIMARY TITLES */}
        <div className="title-wrapper-block">
          <h1 className="blog-title">{blog.title}</h1>
          <div className="title-gradient-accent"></div>
        </div>

        <div className="blog-author-meta">
          <div className="author-badge">
            <User size={14} className="meta-svg" />
            <span>By <strong className="meta-username">{blog.author?.name || "Anonymous User"}</strong></span>
          </div>
          <div className="meta-dot">•</div>
          {blog.createdAt && (
            <div className="publish-date">
              <Calendar size={14} className="meta-svg" />
              <span>Deployed {formatDate(blog.createdAt)}</span>
            </div>
          )}
        </div>

        <div className="blog-content-body">{blog.content}</div>

        <div className="creative-divider">
          <Layers size={16} className="divider-icon" />
          <div className="divider-line"></div>
        </div>

        {/* COMMENTS ELEMENT */}
        <div className="comments-section">
          <div className="section-subtitle">
            <MessageSquare size={18} className="subtitle-icon" />
            <h3>Discussions ({comments.length})</h3>
          </div>

          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <div className="textarea-glow-container">
              <textarea
                placeholder="Join the grid discussion, submit a code review or message..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={isSubmittingComment}
                required
              />
              <div className="textarea-glow-line"></div>
            </div>
            <div className="form-submit-row">
              <button
                type="submit"
                className="add-comment-btn"
                disabled={isSubmittingComment || !commentText.trim()}
              >
                {isSubmittingComment ? (
                  <>
                    <Loader2 className="spin" size={16} /> <span>Routing packet...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Node</span>
                    <Send size={12} className="send-icon" />
                  </>
                )}
                <div className="btn-shine"></div>
              </button>
            </div>
          </form>

          {/* COMMENTS FEED */}
          <div className="comments-feed-wrapper">
            {comments.length > 0 ? (
              comments.map((comment, index) => (
                <div 
                  key={comment._id} 
                  className="comment-card"
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  <div className="comment-main-content">
                    <div className="comment-attribution">
                      <span className="commenter-username">
                        {comment.user?.name || "External Peer"}
                      </span>
                      <span className="comment-dot-divider">•</span>
                      <span className="comment-date-stamp">
                        {formatDate(comment.createdAt || comment.date || new Date())}
                      </span>
                    </div>
                    <p className="comment-text-body">{comment.text}</p>
                  </div>

                  {comment.user?._id === userId && (
                    <button
                      className="delete-comment-btn"
                      onClick={() => promptDelete("comment", comment._id)}
                      disabled={deletingCommentId === comment._id}
                      title="Terminate node log"
                    >
                      {deletingCommentId === comment._id ? (
                        <Loader2 className="spin" size={14} />
                      ) : (
                        <Trash2 size={14} />
                      )}
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="empty-comments-state">
                <p>System data arrays empty. Post the first workspace thought.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDetails;