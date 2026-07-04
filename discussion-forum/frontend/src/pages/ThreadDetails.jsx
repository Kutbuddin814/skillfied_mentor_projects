import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  User, 
  Folder, 
  Eye, 
  ThumbsUp, 
  CheckCircle2, 
  MessageSquare, 
  Edit3, 
  Trash2, 
  CornerDownRight, 
  Send,
  Loader2
} from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "./ThreadDetails.css";

function ThreadDetails() {
  const { id } = useParams();
  const [thread, setThread] = useState(null);
  const [replies, setReplies] = useState([]);
  const [content, setContent] = useState("");
  const [editingReply, setEditingReply] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [isActionLoading, setIsActionLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const threadRes = await API.get(`/threads/${id}`);
      setThread(threadRes.data.thread);

      const replyRes = await API.get(`/replies/${id}`);
      setReplies(replyRes.data.replies || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to sync conversation data.");
    }
  };

  const submitReply = async () => {
    if (!content.trim()) {
      toast.error("Reply content payload cannot be empty.");
      return;
    }

    setIsActionLoading(true);
    try {
      await API.post(
        `/replies/${id}`,
        { content },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Response published.");
      setContent("");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit reply.");
    } finally {
      setIsActionLoading(false);
    }
  };

  const acceptReply = async (replyId) => {
    try {
      await API.put(
        `/replies/accept/${replyId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Solution accepted as verified answer.");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark answer as accepted.");
    }
  };

  const updateReply = async (replyId) => {
    if (!editContent.trim()) {
      toast.error("Modified content cannot be blank.");
      return;
    }

    try {
      await API.put(
        `/replies/${replyId}`,
        { content: editContent },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.dark("Comment adjustments updated.");
      setEditingReply(null);
      setEditContent("");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit modifications.");
    }
  };

  const deleteReply = async (replyId) => {
    if (!window.confirm("Permanently discard this reply block from history?")) return;

    try {
      await API.delete(`/replies/${replyId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      toast.success("Comment removed.");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to execute discard cycle.");
    }
  };

  if (!thread) {
    return (
      <div className="thread-loading-canvas">
        <Navbar />
        <div className="shimmer-container">
          <Loader2 className="spinner loading-spinner" size={28} />
          <span>Synchronizing discussion arrays...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="thread-details-root">
      <Navbar />

      <div className="thread-page">
        {/* Core Question Blueprint Module Card */}
        <article className="question-card animate-fade-in">
          <h1 className="thread-main-title">{thread.title}</h1>
          
          <div className="question-meta-bar">
            <div className="meta-item author-meta">
              <User size={14} />
              <span>{thread.author?.name}</span>
            </div>
            <div className="meta-item category-meta">
              <Folder size={14} />
              <span>{thread.category}</span>
            </div>
            <div className="meta-item text-slate-400">
              <Eye size={14} />
              <span>{thread.views || 0} Views</span>
            </div>
            <div className="meta-item text-slate-400">
              <ThumbsUp size={14} />
              <span>{thread.upvotes || 0} Votes</span>
            </div>
          </div>

          <div className="thread-description-content">
            <p>{thread.description}</p>
          </div>

          {thread.tags?.length > 0 && (
            <div className="thread-tags-row">
              {thread.tags.map((tag, idx) => (
                <span key={idx} className="thread-tag-item">#{tag}</span>
              ))}
            </div>
          )}
        </article>

        {/* Dynamic Reply Action Box Input Area */}
        <section className="reply-input-section animate-fade-in">
          <div className="reply-box-header">
            <CornerDownRight size={18} color="#4f46e5" />
            <h2>Contribute a Solution</h2>
          </div>
          <div className="reply-textarea-wrapper">
            <textarea
              placeholder="State your code samples, architectural perspectives, or solution tracks clearly..."
              value={content}
              disabled={isActionLoading}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <div className="reply-submit-action-row">
            <button 
              className="submit-reply-btn" 
              onClick={submitReply}
              disabled={isActionLoading || !content.trim()}
            >
              {isActionLoading ? <Loader2 className="spinner" size={16} /> : <Send size={16} />}
              <span>Publish Response</span>
            </button>
          </div>
        </section>

        {/* Main Conversation Stream Feed Section */}
        <div className="replies-feed-header-row">
          <MessageSquare size={18} color="#64748b" />
          <h2>Discussion Stream ({replies.length})</h2>
        </div>

        {replies.length === 0 ? (
          <div className="empty-replies-placeholder animate-fade-in">
            <p>No active feedback blocks recorded yet. Be the first to provide input!</p>
          </div>
        ) : (
          <div className="replies-grid-stack">
            {replies.map((reply) => {
              const isThreadOwner = thread.author?._id === user?.id;
              const isReplyOwner = reply.author?._id === user?.id;
              const hasModPower = user?.role === "admin" || user?.role === "moderator";
              const isCurrentlyEditing = editingReply === reply._id;

              return (
                <article 
                  key={reply._id} 
                  className={`reply-card-node ${reply.isAccepted ? "accepted-solution-card" : ""} animate-fade-in`}
                >
                  {reply.isAccepted && (
                    <div className="solution-check-badge">
                      <CheckCircle2 size={14} />
                      <span>Verified Solution</span>
                    </div>
                  )}

                  <div className="reply-node-header">
                    <div className="reply-node-user-info">
                      <div className="reply-avatar-dot">
                        {reply.author?.name?.charAt(0).toUpperCase()}
                      </div>
                      <h3>{reply.author?.name}</h3>
                    </div>
                  </div>

                  {/* Text Editor Modification Canvas Toggle */}
                  <div className="reply-node-body">
                    {isCurrentlyEditing ? (
                      <div className="inline-editor-container">
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                        />
                        <div className="inline-editor-actions">
                          <button className="btn-editor save-edit" onClick={() => updateReply(reply._id)}>Save Changes</button>
                          <button className="btn-editor cancel-edit" onClick={() => setEditingReply(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <p className="reply-text-paragraph">{reply.content}</p>
                    )}
                  </div>

                  {/* Contextual Action Toolbar System */}
                  {!isCurrentlyEditing && (
                    <div className="reply-node-action-toolbar">
                      <div className="primary-actions-group">
                        {isThreadOwner && !reply.isAccepted && (
                          <button className="toolbar-btn accept-action-btn" onClick={() => acceptReply(reply._id)}>
                            <CheckCircle2 size={14} />
                            <span>Accept Solution</span>
                          </button>
                        )}
                      </div>

                      <div className="privileged-actions-group">
                        {isReplyOwner && (
                          <button className="toolbar-btn edit-action-btn" onClick={() => { setEditingReply(reply._id); setEditContent(reply.content); }}>
                            <Edit3 size={14} />
                            <span>Edit</span>
                          </button>
                        )}
                        {(isReplyOwner || hasModPower) && (
                          <button className="toolbar-btn delete-action-btn" onClick={() => deleteReply(reply._id)}>
                            <Trash2 size={14} />
                            <span>Discard</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ThreadDetails;