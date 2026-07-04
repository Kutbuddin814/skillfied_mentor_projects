import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Calendar, Mail, Heart, MessageCircle, Share2, ClipboardList,
  CornerDownLeft, Check, X, Clipboard, Link2, Users, ArrowLeft,
  UserPlus, UserMinus
} from "lucide-react";
import API from "../services/api";
import "./Dashboard.css";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Active View Tab Filtering Controller state
  const [activeTab, setActiveTab] = useState("posts"); // "posts", "replies", "media", "likes"

  // Interaction UI tracking mechanics hooks
  const [activeCommentBox, setActiveCommentBox] = useState(null); 
  const [commentText, setCommentText] = useState("");
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [activeShareUrl, setActiveShareUrl] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [isConnectionsOpen, setIsConnectionsOpen] = useState(false);
  const [connectionsTab, setConnectionsTab] = useState("following"); 

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/profile");
      setUser(res.data);

      const postRes = await API.get(`/posts/user/${res.data._id}`);
      setPosts(postRes.data);
    } catch (error) {
      console.error("Profile payload sync drops:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (postId) => {
    if (!user?._id) return;
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post._id === postId) {
          const hasLiked = post.likes?.includes(user._id);
          const updatedLikes = hasLiked
            ? post.likes.filter((id) => id !== user._id) 
            : [...(post.likes || []), user._id];        
          return { ...post, likes: updatedLikes };
        }
        return post;
      })
    );

    try {
      const res = await API.put(`/posts/${postId}/like`);
      setPosts((prevPosts) => prevPosts.map((post) => (post._id === postId ? res.data : post)));
    } catch (error) {
      console.error(error);
    }
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post._id === postId) {
          const mockComment = {
            _id: Date.now().toString(),
            text: commentText,
            user: { name: user?.name || "User", username: user?.username || "user" },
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
    }
  };

  const handleShareClick = (postId) => {
    const directLink = `${window.location.origin}/posts/${postId}`;
    setActiveShareUrl(directLink);
    setIsShareOpen(true);
    setIsCopied(false);
  };

  const executeClipboardCopy = () => {
    navigator.clipboard.writeText(activeShareUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const openConnectionsModal = (tabName) => {
    setConnectionsTab(tabName);
    setIsConnectionsOpen(true);
  };

  // Real-time Follow State Modifiers Inside Connections List
  const handleModalUserFollow = async (targetId) => {
    if (!user?._id) return;

    // 1. Locally update the UI state to change the button text immediately
    const amIFollowing = user.following?.some(u => u._id === targetId);
    let updatedFollowing = [...(user.following || [])];

    if (amIFollowing) {
      updatedFollowing = updatedFollowing.filter(u => u._id !== targetId);
    } else {
      const temporaryUserObj = (connectionsTab === "following" ? user.following : user.followers).find(u => u._id === targetId);
      if (temporaryUserObj) updatedFollowing.push(temporaryUserObj);
    }

    setUser({ ...user, following: updatedFollowing });

    // 2. Perform silent backend update request
    try {
      const res = await API.put(`/users/follow/${targetId}`);
      if (res.data && res.data.following) {
        setUser(res.data); // Refresh context using deep populated payload from backend controller
      } else {
        fetchProfile();
      }
    } catch (error) {
      console.error("Connection sync failed, rolling back layout:", error);
      fetchProfile();
    }
  };

  if (isLoading) {
    return (
      <div className="x-dashboard-layout">
        <div className="x-empty-feed"><span className="spinner" style={{ width: "32px", height: "32px", marginTop: "100px" }}></span></div>
      </div>
    );
  }

  const getFilteredFeedPosts = () => {
    switch(activeTab) {
      case "replies":
        return posts.filter(post => post.comments?.some(c => c.user?._id === user._id || c.user === user._id));
      case "media":
        return posts.filter(post => post.image && post.image !== "");
      case "likes":
        return posts.filter(post => post.likes?.includes(user._id));
      case "posts":
      default:
        return posts; 
    }
  };

  const currentFilteredFeed = getFilteredFeedPosts();
  const activeConnectionList = connectionsTab === "following" ? user?.following : user?.followers;

  return (
    <div className="x-dashboard-layout">
      <main className="x-timeline">
        
        {/* PREMIUM X-STYLE TITLE HEADER WITH BACK BUTTON */}
        <header className="x-timeline-header x-profile-header-container">
          <button 
            type="button" 
            className="x-back-btn" 
            onClick={() => navigate("/dashboard")}
            title="Back to Dashboard"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="x-header-title-group">
            <h2>{user?.name || "Profile"}</h2>
            <span className="x-profile-post-count">{posts.length} Posts</span>
          </div>
        </header>

        <div className="x-profile-billboard">
          <div className="x-banner-canopy"></div>
          <div className="x-profile-avatar-anchor">
            <div className="x-avatar profile-hero-avatar">{(user?.name || "U").charAt(0).toUpperCase()}</div>
          </div>
        </div>

        <div className="x-profile-details-box">
          <h1 className="x-profile-main-title">{user?.name}</h1>
          <span className="x-profile-handle-sub">
            @{user?.username || `user_${user?._id?.slice(-5)}`}
          </span>

          <div className="x-meta-rows">
            <div className="x-meta-item"><Mail size={14} /> <span>{user?.email}</span></div>
            <div className="x-meta-item"><Calendar size={14} /> <span>Joined June 2026</span></div>
          </div>

          <div className="x-relations-metrics">
            <button type="button" className="clickable-metric" onClick={() => openConnectionsModal("following")}>
              <strong>{user?.following?.length || 0}</strong> <span>Following</span>
            </button>
            <button type="button" className="clickable-metric" onClick={() => openConnectionsModal("followers")}>
              <strong>{user?.followers?.length || 0}</strong> <span>Followers</span>
            </button>
          </div>
        </div>

        <div className="x-profile-tabs-nav">
          <button type="button" className={`x-prof-tab ${activeTab === "posts" ? "active" : ""}`} onClick={() => setActiveTab("posts")}>Posts</button>
          <button type="button" className={`x-prof-tab ${activeTab === "replies" ? "active" : ""}`} onClick={() => setActiveTab("replies")}>Replies</button>
          <button type="button" className={`x-prof-tab ${activeTab === "media" ? "active" : ""}`} onClick={() => setActiveTab("media")}>Media</button>
          <button type="button" className={`x-prof-tab ${activeTab === "likes" ? "active" : ""}`} onClick={() => setActiveTab("likes")}>Likes</button>
        </div>

        <div className="x-feed">
          {currentFilteredFeed.length === 0 ? (
            <div className="x-empty-feed">
              <ClipboardList size={32} color="#71767b" style={{ marginBottom: "12px" }} />
              <p>No records found matching your active "{activeTab}" filter tracking layer matrix.</p>
            </div>
          ) : (
            currentFilteredFeed.map((post) => {
              const isLikedByMe = post.likes?.includes(user?._id);
              const isCommentBoxOpen = activeCommentBox === post._id;

              return (
                <article key={post._id} className="x-post-wrapper" style={{ flexDirection: "column" }}>
                  <div style={{ display: "flex", gap: "12px", width: "100%" }}>
                    <div className="x-avatar-aside">
                      <div className="x-avatar basic-avatar">{(user?.name || "U").charAt(0).toUpperCase()}</div>
                    </div>

                    <div className="x-post-main">
                      <header className="x-post-info">
                        <span className="x-author-name">{user?.name}</span>
                        <span className="x-author-handle">@{user?.username || "user"}</span>
                      </header>
                      <div className="x-post-body">
                        <p>{post.text}</p>
                        {post.image && (
                          <div className="x-post-media-container">
                            <img src={`http://localhost:5000${post.image}`} alt="Media content payload layout" />
                          </div>
                        )}
                      </div>

                      <footer className="x-post-actions-toolbar">
                        <button type="button" className={`x-action-link comment-link ${isCommentBoxOpen ? "active-blue" : ""}`}
                          onClick={() => { setActiveCommentBox(isCommentBoxOpen ? null : post._id); setCommentText(""); }}
                        >
                          <MessageCircle size={16} /> <span>{post.comments?.length || 0}</span>
                        </button>
                        <button type="button" className={`x-action-link heart-link ${isLikedByMe ? "liked" : ""}`} onClick={() => handleLike(post._id)}>
                          <Heart size={16} fill={isLikedByMe ? "currentColor" : "none"} /> <span>{post.likes?.length || 0}</span>
                        </button>
                        <button type="button" className="x-action-link share-link" onClick={() => handleShareClick(post._id)}><Share2 size={16} /></button>
                      </footer>
                    </div>
                  </div>

                  {isCommentBoxOpen && (
                    <div className="x-comments-section animate-slide-down">
                      <form onSubmit={(e) => handleCommentSubmit(e, post._id)} className="x-comment-form-inline">
                        <input type="text" placeholder="Post your reply" value={commentText} onChange={(e) => setCommentText(e.target.value)} autoFocus />
                        <button type="submit" disabled={!commentText.trim()} className="x-comment-submit-mini-btn"><CornerDownLeft size={14} /></button>
                      </form>
                      <div className="x-comments-list">
                        {post.comments && post.comments.map((comment) => (
                          <div key={comment._id} className="x-comment-item-row">
                            <div className="x-avatar comment-mini-avatar">{(comment.user?.name || "U").charAt(0).toUpperCase()}</div>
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
      {/* CONNECTIONS POPUP DIALOG WINDOW WITH ACTIONABLE INNER BUTTONS              */}
      {/* ========================================================================= */}
      {isConnectionsOpen && (
        <div className="x-modal-overlay" onClick={() => setIsConnectionsOpen(false)}>
          <div className="x-share-modal-card x-connections-modal" onClick={(e) => e.stopPropagation()}>
            <header className="x-modal-top-bar">
              <div className="x-modal-header-profile-slug">
                <h3>{user?.name}</h3>
                <span className="x-profile-handle-sub">@{user?.username || "user"}</span>
              </div>
              <button type="button" className="x-close-modal-btn" onClick={() => setIsConnectionsOpen(false)}><X size={18} /></button>
            </header>
            
            <div className="x-profile-tabs-nav">
              <button type="button" className={`x-prof-tab ${connectionsTab === "followers" ? "active" : ""}`} onClick={() => setConnectionsTab("followers")}>Followers</button>
              <button type="button" className={`x-prof-tab ${connectionsTab === "following" ? "active" : ""}`} onClick={() => setConnectionsTab("following")}>Following</button>
            </div>

            <div className="x-modal-connections-stream">
              {!activeConnectionList || activeConnectionList.length === 0 ? (
                <div className="x-empty-feed" style={{ padding: "30px 10px" }}>
                  <Users size={28} color="#71767b" style={{ marginBottom: "8px" }} />
                  <p>No connections listed under this filter segment.</p>
                </div>
              ) : (
                activeConnectionList.map((connUser) => {
                  const amIFollowingThisRowUser = user.following?.some(u => u._id === connUser._id);
                  const isMe = connUser._id === user._id;

                  return (
                    <div key={connUser._id} className="x-connection-user-row">
                      <div className="x-user-card-identity" style={{ display: "flex", gap: "12px", flex: 1, minWidth: 0 }}>
                        <div className="x-avatar basic-avatar">{(connUser.name || "U").charAt(0).toUpperCase()}</div>
                        <div className="x-connection-row-metadata" style={{ minWidth: 0 }}>
                          <span className="x-author-name">{connUser.name}</span>
                          <span className="x-author-handle">@{connUser.username || "user"}</span>
                        </div>
                      </div>

                      {/* ACTION BUTTON WRAPPER MODULE */}
                      {!isMe && (
                        <div className="x-user-card-action">
                          <button
                            type="button"
                            className={`x-follow-toggle-btn mini-modal-btn ${amIFollowingThisRowUser ? "following-state" : "follow-state"}`}
                            onClick={() => handleModalUserFollow(connUser._id)}
                          >
                            {amIFollowingThisRowUser ? (
                              <>
                                <span className="btn-label-default">Following</span>
                                <span className="btn-label-hover"><UserMinus size={12} /> Unfollow</span>
                              </>
                            ) : (
                              <>
                                <UserPlus size={12} /> Follow
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* SHARE MODAL PANEL SYSTEM */}
      {isShareOpen && (
        <div className="x-modal-overlay" onClick={() => setIsShareOpen(false)}>
          <div className="x-share-modal-card" onClick={(e) => e.stopPropagation()}>
            <header className="x-modal-top-bar">
              <h3>Share Post</h3>
              <button type="button" className="x-close-modal-btn" onClick={() => setIsShareOpen(false)}><X size={18} /></button>
            </header>
            <div className="x-modal-body-panel">
              <p className="x-modal-descriptor-string">Copy the resource locator link below to share this timeline asset profile references.</p>
              <div className="x-link-display-tray">
                <div className="x-link-icon-axis"><Link2 size={16} color="#71767b" /></div>
                <input type="text" value={activeShareUrl} readOnly onClick={(e) => e.target.select()} />
                <button type="button" className={`x-modal-copy-action-trigger ${isCopied ? "copied" : ""}`} onClick={executeClipboardCopy}>
                  {isCopied ? <><Check size={14} /> <span>Copied</span></> : <><Clipboard size={14} /> <span>Copy Link</span></>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;