import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, User, Bell, Users, LogOut, Image, 
  Heart, MessageCircle, Share2, Sparkles, Send,
  CornerDownLeft, Check, X, Clipboard, Link2
} from "lucide-react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isPosting, setIsPosting] = useState(false);

  // Comments Local States
  const [activeCommentBox, setActiveCommentBox] = useState(null); 
  const [commentText, setCommentText] = useState("");
  
  // Custom Creative Share Modal Window Hooks
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [activeShareUrl, setActiveShareUrl] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setCurrentUser(res.data);
      } catch (error) {
        console.error(error);
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchProfile();
    fetchPosts();
  }, [navigate]);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) return;

    setIsPosting(true);
    try {
      const formData = new FormData();
      formData.append("text", text);
      if (image) {
        formData.append("image", image);
      }

      await API.post("/posts", formData);

      setText("");
      setImage(null);
      setImagePreview(null);
      fetchPosts();
    } catch (error) {
      console.error(error);
    } finally {
      setIsPosting(false);
    }
  };

  // Real-time Optimistic Like Handling System
  const handleLike = async (id) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post._id === id) {
          const hasLiked = post.likes?.includes(currentUser?._id);
          const updatedLikes = hasLiked
            ? post.likes.filter(userId => userId !== currentUser?._id)
            : [...(post.likes || []), currentUser?._id];

          return { ...post, likes: updatedLikes };
        }
        return post;
      })
    );

    try {
      const res = await API.put(`/posts/${id}/like`);
      setPosts(prevPosts =>
        prevPosts.map(post => post._id === id ? res.data : post)
      );
    } catch (error) {
      console.error("Network sync failed, rolling back like state:", error);
      fetchPosts(); 
    }
  };

  // Real-time Comment Submission Action
  const handleCommentSubmit = async (e, postId) => {
  e.preventDefault();
  if (!commentText.trim()) return;

  // 1. Instantly push comment locally using the logged-in user's true data
  setPosts((prevPosts) =>
    prevPosts.map((post) => {
      if (post._id === postId) {
        const mockComment = {
          _id: Date.now().toString(),
          text: commentText,
          //  FIX: Link directly to the active currentUser state object variables
          user: { 
            name: currentUser?.name || "Anonymous", 
            username: currentUser?.username || "user" 
          },
          createdAt: new Date()
        };
        return { ...post, comments: [...(post.comments || []), mockComment] };
      }
      return post;
    })
  );

  const backupText = commentText;
  setCommentText("");

  try {
    const res = await API.put(`/posts/${postId}/comment`, { text: backupText });
    setPosts((prevPosts) => prevPosts.map((p) => (p._id === postId ? res.data : p)));
  } catch (error) {
    console.error("Comment post error:", error);
    fetchPosts();
  }
};

  // Triggering the Premium Share Canopy Modal Window
  const handleShareClick = (postId) => {
    const directLink = `${window.location.origin}/posts/${postId}`;
    setActiveShareUrl(directLink);
    setIsShareOpen(true);
    setIsCopied(false);
  };

  // Execute Copying sequence to local operating system
  const executeClipboardCopy = () => {
    navigator.clipboard.writeText(activeShareUrl);
    setIsCopied(true);
    
    // Auto-revert success visual feedback check indicator state after 2 seconds
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="x-dashboard-layout">

      {/* LEFT COLUMN: Twitter-Inspired Sidebar Navigation */}
      <aside className="x-sidebar">
        <div className="x-sidebar-sticky">
          <div className="x-brand-logo" onClick={() => navigate("/dashboard")}>
            <Sparkles size={28} color="#e7e9ea" />
          </div>

          <nav className="x-nav-menu">
            <button className="x-nav-item active" onClick={() => navigate("/dashboard")}>
              <Home size={22} /> <span className="nav-label">Home</span>
            </button>
            <button className="x-nav-item" onClick={() => navigate("/notifications")}>
              <Bell size={22} /> <span className="nav-label">Notifications</span>
            </button>
            <button className="x-nav-item" onClick={() => navigate("/users")}>
              <Users size={22} /> <span className="nav-label">Explore Users</span>
            </button>
            <button className="x-nav-item" onClick={() => navigate("/profile")}>
              <User size={22} /> <span className="nav-label">Profile</span>
            </button>
          </nav>

          <div className="x-sidebar-footer">
            <div className="x-mini-profile">
              <div className="x-avatar">{currentUser?.name?.charAt(0).toUpperCase() || "U"}</div>
              <div className="x-profile-meta">
                <span className="x-profile-name">{currentUser?.name}</span>
                <span className="x-profile-handle">@user_{currentUser?._id?.slice(-5)}</span>
              </div>
            </div>
            <button className="x-logout-btn" onClick={handleLogout} title="Log Out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* CENTER TIMELINE LAYER */}
      <main className="x-timeline">
        <header className="x-timeline-header">
          <h2>Home</h2>
        </header>

        {/* COMPOSER COMPONENT */}
        <div className="x-composer-card">
          <div className="x-avatar-aside">
            <div className="x-avatar">{currentUser?.name?.charAt(0).toUpperCase() || "U"}</div>
          </div>

          <form onSubmit={handlePost} className="x-composer-form">
            <textarea
              placeholder="What is happening?!"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={280}
            />

            {imagePreview && (
              <div className="x-composer-preview">
                <img src={imagePreview} alt="Upload workspace thumbnail preview" />
                <button type="button" className="x-clear-preview" onClick={() => { setImage(null); setImagePreview(null); }}>×</button>
              </div>
            )}

            <div className="x-composer-actions">
              <div className="x-toolbar-tools">
                <label htmlFor="media-upload" className="x-tool-btn" title="Media Upload">
                  <Image size={18} />
                </label>
                <input
                  id="media-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />
                {text.length > 0 && (
                  <span className="x-char-counter">{280 - text.length}</span>
                )}
              </div>

              <button
                type="submit"
                className="x-submit-btn"
                disabled={isPosting || (!text.trim() && !image)}
              >
                {isPosting ? <span className="spinner" style={{ width: "16px", height: "16px" }}></span> : <><Send size={14} /> Post</>}
              </button>
            </div>
          </form>
        </div>

        {/* TIMELINE FEED LOOP */}
        <div className="x-feed">
          {posts.length === 0 ? (
            <div className="x-empty-feed">
              <p>No posts in your space yet. Start typing to build your timeline!</p>
            </div>
          ) : (
            posts.map((post) => {
              const isLikedByMe = post.likes?.includes(currentUser?._id);
              const isCommentBoxOpen = activeCommentBox === post._id;

              return (
                <article key={post._id} className="x-post-wrapper" style={{ flexDirection: "column" }}>
                  
                  {/* Top Row Block: Main Tweet Frame Layout */}
                  <div style={{ display: "flex", gap: "12px", width: "100%" }}>
                    <div className="x-avatar-aside">
                      <div className="x-avatar basic-avatar">
                        {(post.user?.name || "U").charAt(0).toUpperCase()}
                      </div>
                    </div>

                    <div className="x-post-main">
                      <header className="x-post-info">
                        <span className="x-author-name">{post.user?.name || post.user?.username}</span>
                        <span className="x-author-handle">@post_{post._id?.slice(-5)}</span>
                      </header>

                      <div className="x-post-body">
                        <p>{post.text}</p>
                        {post.image && (
                          <div className="x-post-media-container">
                            <img
                              src={`http://localhost:5000${post.image}`}
                              alt="Attached timeline attachment assets"
                              loading="lazy"
                            />
                          </div>
                        )}
                      </div>

                      {/* POST ACTION TOOLBAR */}
                      <footer className="x-post-actions-toolbar">
                        <button 
                          type="button" 
                          className={`x-action-link comment-link ${isCommentBoxOpen ? "active-blue" : ""}`}
                          onClick={() => {
                            setActiveCommentBox(isCommentBoxOpen ? null : post._id);
                            setCommentText("");
                          }}
                        >
                          <MessageCircle size={16} />
                          <span>{post.comments?.length || 0}</span>
                        </button>

                        <button
                          type="button"
                          className={`x-action-link heart-link ${isLikedByMe ? "liked" : ""}`}
                          onClick={() => handleLike(post._id)}
                        >
                          <Heart size={16} fill={isLikedByMe ? "currentColor" : "none"} />
                          <span>{post.likes?.length || 0}</span>
                        </button>

                        <button 
                          type="button" 
                          className="x-action-link share-link"
                          onClick={() => handleShareClick(post._id)}
                        >
                          <Share2 size={16} />
                        </button>
                      </footer>
                    </div>
                  </div>

                  {/* Bottom Row Block: Dynamic Slide-down Comments Component Drawer */}
                  {isCommentBoxOpen && (
                    <div className="x-comments-section animate-slide-down">
                      
                      {/* Form Field Area */}
                      <form onSubmit={(e) => handleCommentSubmit(e, post._id)} className="x-comment-form-inline">
                        <input 
                          type="text" 
                          placeholder="Post your reply" 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          autoFocus
                        />
                        <button type="submit" disabled={!commentText.trim()} className="x-comment-submit-mini-btn">
                          <CornerDownLeft size={14} />
                        </button>
                      </form>

                      {/* Generated List Layout Array */}
                      <div className="x-comments-list">
                        {post.comments && post.comments.map((comment) => (
                          <div key={comment._id} className="x-comment-item-row">
                            <div className="x-avatar comment-mini-avatar">
                              {(comment.user?.name || "U").charAt(0).toUpperCase()}
                            </div>
                            <div className="x-comment-item-content">
                              <header className="x-comment-item-meta">
                                <span className="x-comment-author">{comment.user?.name || "User"}</span>
                                <span className="x-comment-time">· Reply</span>
                              </header>
                              <p className="x-comment-text-string">{comment.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}

                </article>
              );
            })
          )}
        </div>
      </main>

      {/* ========================================================================= */}
      {/* PREMIUM SHARE OVERLAY MODAL COMPONENT */}
      {/* ========================================================================= */}
      {isShareOpen && (
        <div className="x-modal-overlay" onClick={() => setIsShareOpen(false)}>
          <div className="x-share-modal-card" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header Row */}
            <header className="x-modal-top-bar">
              <h3>Share Post</h3>
              <button type="button" className="x-close-modal-btn" onClick={() => setIsShareOpen(false)}>
                <X size={18} />
              </button>
            </header>

            {/* Modal Interactive Content Body */}
            <div className="x-modal-body-panel">
              <p className="x-modal-descriptor-string">Copy the internal resource identifier link below to distribute this timeline post across other platforms.</p>
              
              <div className="x-link-display-tray">
                <div className="x-link-icon-axis">
                  <Link2 size={16} color="#71767b" />
                </div>
                <input 
                  type="text" 
                  value={activeShareUrl} 
                  readOnly 
                  onClick={(e) => e.target.select()}
                />
                
                <button 
                  type="button" 
                  className={`x-modal-copy-action-trigger ${isCopied ? "copied" : ""}`} 
                  onClick={executeClipboardCopy}
                >
                  {isCopied ? (
                    <>
                      <Check size={14} /> <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Clipboard size={14} /> <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Modal Footer Deck */}
            <footer className="x-modal-action-footer">
              <button type="button" className="x-modal-dismiss-btn" onClick={() => setIsShareOpen(false)}>
                Done
              </button>
            </footer>

          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;