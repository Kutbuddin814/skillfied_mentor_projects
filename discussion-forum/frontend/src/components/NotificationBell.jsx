import { useEffect, useState, useRef } from "react";
import { Bell, BellOff, Check, Sparkles } from "lucide-react";
import API from "../services/api";
import socket from "../socket";
import "./NotificationBell.css";

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [show, setShow] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    loadNotifications();

    socket.on("newNotification", (notification) => {
      setNotifications((prev) => [notification, ...prev]);
    });

    // Handle clicking outside the overlay matrix safely
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      socket.off("newNotification");
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await API.get("/notifications", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Error syncing platform alerts:", err);
    }
  };

  const markRead = async (id) => {
    try {
      await API.put(`/notifications/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Failed to update execution read state:", err);
    }
  };

  const markAllAsRead = async () => {
    // Optional feature enhancement for production UX scaling
    const unreadItems = notifications.filter(n => !n.read);
    if (unreadItems.length === 0) return;
    
    try {
      await Promise.all(unreadItems.map(item => 
        API.put(`/notifications/${item._id}`, {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
      ));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="notification-bell-root" ref={dropdownRef}>
      {/* Premium Notification Interface Trigger */}
      <button
        className={`bell-action-trigger ${show ? "trigger-active" : ""}`}
        onClick={() => setShow(!show)}
        aria-label="Toggle notifications center"
      >
        <Bell size={20} strokeWidth={unreadCount > 0 ? 2.5 : 2} />
        {unreadCount > 0 && (
          <div className="badge-shield">
            <span className="badge-count-value">{unreadCount}</span>
            <span className="badge-ping-ring"></span>
          </div>
        )}
      </button>

      {/* Floating Center Overlay Module */}
      {show && (
        <div className="notifications-overlay-card animate-drop-in">
          <header className="overlay-card-header">
            <div className="header-title-wrapper">
              <h3>Inbox</h3>
              {unreadCount > 0 && <span className="unread-counter-pill">{unreadCount} new</span>}
            </div>
            {unreadCount > 0 && (
              <button className="mark-all-read-btn" onClick={markAllAsRead}>
                <Check size={14} />
                <span>Clear All</span>
              </button>
            )}
          </header>

          <div className="notification-stream-viewport">
            {notifications.length === 0 ? (
              <div className="empty-stream-state">
                <div className="empty-bell-graphic">
                  <BellOff size={28} />
                </div>
                <p className="empty-title">All caught up!</p>
                <p className="empty-subtitle">New responses or system mentions will show up right here.</p>
              </div>
            ) : (
              <div className="notifications-list-group">
                {notifications.map((item) => (
                  <div
                    key={item._id}
                    className={`stream-item-node ${item.read ? "node-read" : "node-unread"}`}
                    onClick={() => markRead(item._id)}
                  >
                    {!item.read && <span className="unread-indicator-dot" />}
                    
                    <div className="node-content-wrapper">
                      <div className="node-author-row">
                        <span className="node-sender-name">{item.sender?.name || "System"}</span>
                        {!item.read && <Sparkles size={11} className="sparkle-icon" />}
                      </div>
                      <p className="node-message-paragraph">{item.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;