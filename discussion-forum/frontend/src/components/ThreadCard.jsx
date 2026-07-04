import { Link } from "react-router-dom";
import { 
  ChevronUp, 
  ChevronDown, 
  User, 
  Folder, 
  Eye, 
  ArrowRight 
} from "lucide-react";
import "./ThreadCard.css";

function ThreadCard({ thread, vote }) {
  return (
    <article className="feed-thread-card animate-fade-in">
      {/* Premium Compact Interaction Sidebar Block */}
      <div className="feed-vote-panel">
        <button
          className="feed-vote-action-btn up-action"
          onClick={() => vote(thread._id, "upvote")}
          aria-label="Upvote this discussion"
        >
          <ChevronUp size={20} />
        </button>

        <span className="feed-vote-display-value">
          {thread.upvotes || 0}
        </span>

        <button
          className="feed-vote-action-btn down-action"
          onClick={() => vote(thread._id, "downvote")}
          aria-label="Downvote this discussion"
        >
          <ChevronDown size={20} />
        </button>
      </div>

      {/* Main Core Feed Content Panel Layout */}
      <div className="feed-card-body">
        <header className="feed-card-header">
          <Link to={`/thread/${thread._id}`} className="feed-card-title-link">
            <h2>{thread.title}</h2>
            <ArrowRight className="card-arrow-hover-icon" size={16} />
          </Link>
        </header>

        <p className="feed-card-excerpt-text">
          {thread.description}
        </p>

        {thread.tags?.length > 0 && (
          <div className="feed-card-tags-matrix">
            {thread.tags.map((tag, idx) => (
              <span key={idx} className="feed-pill-tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <footer className="feed-card-metadata-footer">
          <div className="meta-profile-pill">
            <div className="meta-profile-avatar-fallback">
              {(thread.author?.name || "A").charAt(0).toUpperCase()}
            </div>
            <span className="meta-profile-name-label">
              {thread.author?.name || "Anonymous Engineer"}
            </span>
          </div>

          <div className="meta-metrics-pill-group">
            <div className="meta-metric-inline-pill space-pill">
              <Folder size={13} />
              <span>{thread.category || "General"}</span>
            </div>
            <div className="meta-metric-inline-pill view-pill">
              <Eye size={13} />
              <span>{thread.views || 0}</span>
            </div>
          </div>
        </footer>
      </div>
    </article>
  );
}

export default ThreadCard;