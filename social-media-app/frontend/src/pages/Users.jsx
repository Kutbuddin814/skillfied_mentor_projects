import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // IMPORT NAVIGATE
import { UserPlus, UserMinus, Search, Users as UsersIcon, ArrowLeft } from "lucide-react"; // IMPORT ARROWLEFT
import API from "../services/api";
import "./Users.css";

function Users() {
  const navigate = useNavigate(); // INSTANTIATE NAVIGATION HOOK
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContext = async () => {
      try {
        const profile = await API.get("/auth/profile");
        setCurrentUserId(profile.data._id);
      } catch (err) {
        console.error("Context parsing errors:", err);
      }
    };

    fetchContext();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Failed to parse user directory maps:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async (targetId) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user._id === targetId) {
          const isFollowing = user.followers?.includes(currentUserId);
          const updatedFollowers = isFollowing
            ? user.followers.filter((id) => id !== currentUserId)
            : [...(user.followers || []), currentUserId];
          return { ...user, followers: updatedFollowers };
        }
        return user;
      })
    );

    try {
      await API.put(`/users/follow/${targetId}`);
      fetchUsers();
    } catch (error) {
      console.error("Network synchronization drops on update action:", error);
      fetchUsers();
    }
  };

  return (
    <div className="x-dashboard-layout">
      <main className="x-timeline">
        
        {/* UPDATED HEADER AREA WITH INTEGRATED ACTIONABLE BACK ROW TRIGGER */}
        <header className="x-timeline-header x-explore-header">
          <div className="x-profile-header-container" style={{ padding: 0 }}>
            <button 
              type="button" 
              className="x-back-btn" 
              onClick={() => navigate("/dashboard")}
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="x-header-title-group">
              <h2>Connect</h2>
            </div>
          </div>
          
          <div className="x-search-pill-bar">
            <Search size={16} color="#71767b" />
            <input type="text" placeholder="Search creators, devs, friends..." disabled />
          </div>
        </header>

        <div className="x-users-directory-list">
          {isLoading ? (
            <div className="x-empty-feed">
              <span className="spinner" style={{ width: "24px", height: "24px", margin: "20px auto" }}></span>
            </div>
          ) : users.length === 0 ? (
            <div className="x-empty-feed">
              <UsersIcon size={32} color="#71767b" style={{ marginBottom: "12px" }} />
              <p>No other active profiles found in this workspace instance.</p>
            </div>
          ) : (
            users.map((user) => {
              if (user._id === currentUserId) return null;
              const amIFollowing = user.followers?.includes(currentUserId);

              return (
                <div key={user._id} className="x-directory-user-card">
                  <div className="x-user-card-identity">
                    <div className="x-avatar basic-avatar">
                      {(user.name || "U").charAt(0).toUpperCase()}
                    </div>
                    
                    <div className="x-user-meta-stack">
                      <div className="x-user-title-row">
                        <span className="x-author-name">{user.name || user.username}</span>
                        <span className="x-author-handle">@user_{user._id?.slice(-5)}</span>
                      </div>
                      <p className="x-user-card-bio">Exploring new framework spaces on this social timeline ecosystem.</p>
                    </div>
                  </div>

                  <div className="x-user-card-action">
                    <button
                      type="button"
                      className={`x-follow-toggle-btn ${amIFollowing ? "following-state" : "follow-state"}`}
                      onClick={() => handleFollow(user._id)}
                    >
                      {amIFollowing ? (
                        <>
                          <span className="btn-label-default">Following</span>
                          <span className="btn-label-hover"><UserMinus size={14} /> Unfollow</span>
                        </>
                      ) : (
                        <>
                          <UserPlus size={14} /> Follow
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}

export default Users;