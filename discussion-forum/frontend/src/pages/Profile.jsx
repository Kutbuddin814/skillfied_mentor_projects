import { useEffect, useState } from "react";
import { 
  MessageSquare, 
  Award, 
  CornerDownRight, 
  ThumbsUp, 
  Eye, 
  Folder, 
  ChevronRight,
  Clock
} from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [threads, setThreads] = useState([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const profileRes = await API.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(profileRes.data.user);

      const threadRes = await API.get(
        `/threads/user/${profileRes.data.user._id}`
      );

      setThreads(threadRes.data.threads);
    } catch (err) {
      console.error("Failed to load profile details:", err);
    } finally {
      setIsInitialLoad(false);
    }
  };

  // Human-crafted Skeleton Loader prevents ugly layout shifting
  if (isInitialLoad) {
    return (
      <>
        <Navbar />
        <div className="profile-container skeleton-active">
          <div className="profile-card skeleton-box"></div>
          <div className="my-threads skeleton-box"></div>
        </div>
      </>
    );
  }

  return (
    <div className="profile-page-wrapper">
      <Navbar />

      <div className="profile-container">
        {/* Left Column: Premium Bio & User Stats Identity Card */}
        <aside className="profile-card">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="avatar-glow-ring"></div>
          </div>

          <h2 className="user-name">{user?.name}</h2>
          <p className="user-email">{user?.email}</p>

          <hr className="profile-divider" />

          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-icon-badge blue-badge">
                <MessageSquare size={16} />
              </div>
              <div className="stat-text-meta">
                <h3>{threads.length}</h3>
                <span>Threads</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon-badge gold-badge">
                <Award size={16} />
              </div>
              <div className="stat-text-meta">
                <h3>120</h3>
                <span>Reputation</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon-badge purple-badge">
                <CornerDownRight size={16} />
              </div>
              <div className="stat-text-meta">
                <h3>35</h3>
                <span>Replies</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: Dynamic Feed Interaction Hub */}
        <main className="my-threads">
          <div className="section-header">
            <h2>My Discussions</h2>
            <span className="thread-count-pill">{threads.length} Active</span>
          </div>

          {threads.length === 0 ? (
            <div className="empty-threads-state">
              <MessageSquare size={40} className="empty-icon" />
              <p>You haven't initiated any discussion threads yet.</p>
            </div>
          ) : (
            <div className="threads-feed-grid">
              {threads.map((thread) => (
                <article className="profile-thread-card" key={thread._id}>
                  <div className="thread-main-content">
                    <div className="thread-title-area">
                      <h3>{thread.title}</h3>
                      <ChevronRight className="thread-arrow-link" size={16} />
                    </div>
                    <p>{thread.description}</p>
                  </div>

                  <div className="profile-thread-footer">
                    <div className="footer-metric-group">
                      <div className="metric-pill">
                        <ThumbsUp size={13} />
                        <span>{thread.upvotes || 0}</span>
                      </div>
                      <div className="metric-pill">
                        <Eye size={13} />
                        <span>{thread.views || 0}</span>
                      </div>
                    </div>

                    <div className="metric-pill category-pill">
                      <Folder size={13} />
                      <span>{thread.category || "General"}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Profile;