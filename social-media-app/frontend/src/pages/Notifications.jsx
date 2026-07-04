import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // IMPORT NAVIGATE
import { Heart, UserPlus, BellOff, ArrowLeft } from "lucide-react"; // IMPORT ARROWLEFT
import API from "../services/api";
import "./Dashboard.css";
import "./Notifications.css"; 

function Notifications() {
  const navigate = useNavigate(); // INSTANTIATE NAVIGATION HOOK
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications");
      setNotifications(res.data);
    } catch (error) {
      console.error("Failed to parse event stream updates:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="x-dashboard-layout">
      <main className="x-timeline">
        
        {/* UPDATED HEADER: INTEGRATED FUNCTIONAL BACK NAVIGATION CONNECTOR */}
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
            <h2>Notifications</h2>
          </div>
        </header>

        <div className="x-notification-stream">
          {isLoading ? (
            <div className="x-empty-feed">
              <span className="spinner" style={{ width: "24px", height: "24px", margin: "20px auto" }}></span>
            </div>
          ) : notifications.length === 0 ? (
            <div className="x-empty-feed">
              <BellOff size={32} color="#71767b" style={{ marginBottom: "12px" }} />
              <p>Nothing to see here yet — when people interact with your content, it'll show up here.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div key={notification._id} className="x-notify-row">
                <div className="x-notify-badge-axis">
                  {notification.type === "LIKE" ? (
                    <Heart size={22} color="#f91880" fill="#f91880" />
                  ) : (
                    <UserPlus size={22} color="#1d9bf0" fill="#1d9bf0" />
                  )}
                </div>

                <div className="x-notify-payload">
                  <div className="x-avatar basic-avatar">
                    {(notification.sender?.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="x-notify-text-line">
                    <span className="x-author-name">{notification.sender?.name || "Someone"}</span>{" "}
                    <span className="x-notify-verb">
                      {notification.type === "LIKE" ? "liked your post" : "followed you"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default Notifications;