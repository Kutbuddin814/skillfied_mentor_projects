import { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import API from "../services/api";
import "./Chat.css";
import { useNavigate } from "react-router-dom";

const socket = io("http://localhost:5000");

function Chat() {
    const user = JSON.parse(localStorage.getItem("user")) || { name: "Guest", email: "" };

    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [groups, setGroups] = useState([]);
    const [selectedGroup, setSelectedGroup] = useState(null);
    
    // UI Modal state for group creation
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newGroupName, setNewGroupName] = useState("");
    const [selectedMembers, setSelectedMembers] = useState([]);

    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    // Auto-scroll to latest message
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (!user.id) return;
        socket.emit("join", user.id);

        loadUsers();
        loadGroups();

        socket.on("receiveMessage", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });
        
        socket.on("receiveGroupMessage", (msg) => {
            if (selectedGroup && msg.groupId === selectedGroup._id) {
                setMessages((prev) => [...prev, msg]);
            }
        });

        socket.on("onlineUsers", (users) => {
            setOnlineUsers(users);
        });

        return () => {
            socket.off("receiveMessage");
            socket.off("receiveGroupMessage");
            socket.off("onlineUsers");
        };
    }, [selectedGroup]);

    const loadUsers = async () => {
        try {
            const res = await API.get("/users");
            const filtered = res.data.filter((u) => u._id !== user.id);
            setUsers(filtered);
        } catch (err) {
            console.error("Error loading users:", err);
        }
    };

    const loadMessages = async (otherUserId) => {
        try {
            const res = await API.get(`/chat/${user.id}/${otherUserId}`);
            setMessages(res.data);

            for (const msg of res.data) {
                if (msg.receiver === user.id && msg.status !== "seen") {
                    await API.put(`/chat/seen/${msg._id}`);
                }
            }
        } catch (err) {
            console.error("Error loading messages:", err);
        }
    };

    const sendMessage = () => {
        if (!message.trim() || !selectedUser) return;

        socket.emit("sendMessage", {
            sender: user.id,
            receiver: selectedUser._id,
            text: message,
        });

        setMessages((prev) => [
            ...prev,
            {
                _id: Date.now(),
                sender: user.id,
                text: message,
                createdAt: new Date(),
                status: "sent"
            },
        ]);
        setMessage("");
    };

    const sendGroupMessage = () => {
        if (!message.trim() || !selectedGroup) return;

        socket.emit("sendGroupMessage", {
            sender: user.id,
            groupId: selectedGroup._id,
            text: message,
        });

        setMessages((prev) => [
            ...prev,
            {
                _id: Date.now(),
                sender: { _id: user.id, name: user.name },
                text: message,
                createdAt: new Date(),
            },
        ]);
        setMessage("");
    };

    const handleCreateGroupSubmit = async (e) => {
        e.preventDefault();
        if (!newGroupName.trim()) return;

        try {
            await API.post("/groups", {
                name: newGroupName,
                members: [user.id, ...selectedMembers],
            });
            setNewGroupName("");
            setSelectedMembers([]);
            setIsModalOpen(false);
            loadGroups();
        } catch (err) {
            console.error("Error creating group:", err);
        }
    };

    const toggleMemberSelection = (userId) => {
        setSelectedMembers((prev) =>
            prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
        );
    };

    const loadGroups = async () => {
        try {
            const res = await API.get(`/groups/${user.id}`);
            setGroups(res.data);
        } catch (error) {
            console.error("Error loading groups:", error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="chat-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-header">
                    <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
                    <div className="user-details">
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                    </div>
                </div>

                <div className="sidebar-scrollable">
                    <div className="section-header">
                        <h4>Direct Messages</h4>
                    </div>

                    <div className="list-container">
                        {users.map((u) => (
                            <div
                                key={u._id}
                                className={`user-item ${selectedUser?._id === u._id ? "active-user" : ""}`}
                                onClick={() => {
                                    setSelectedUser(u);
                                    setSelectedGroup(null);
                                    loadMessages(u._id);
                                }}
                            >
                                <div className="item-left">
                                    <div className="list-avatar">{u.name.charAt(0).toUpperCase()}</div>
                                    <span className="item-name">{u.name}</span>
                                </div>
                                {onlineUsers.includes(u._id) ? (
                                    <span className="online-badge">Online</span>
                                ) : (
                                    <span className="offline-badge">Offline</span>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="section-header group-section">
                        <h4>Groups</h4>
                        <button className="create-btn" onClick={() => setIsModalOpen(true)}>
                            + New
                        </button>
                    </div>

                    <div className="list-container">
                        {groups.map((group) => (
                            <div
                                key={group._id}
                                className={`user-item ${selectedGroup?._id === group._id ? "active-user" : ""}`}
                                onClick={async () => {
                                    socket.emit("joinGroup", group._id);
                                    setSelectedGroup(group);
                                    setSelectedUser(null);
                                    const res = await API.get(`/chat/group/${group._id}`);
                                    setMessages(res.data);
                                }}
                            >
                                <div className="item-left">
                                    <div className="list-avatar group-av">👥</div>
                                    <span className="item-name">{group.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="chat-area">
                {(selectedUser || selectedGroup) ? (
                    <>
                        <div className="chat-header">
                            <div className="active-chat-info">
                                <div className="list-avatar">
                                    {selectedUser ? selectedUser.name.charAt(0).toUpperCase() : "👥"}
                                </div>
                                <div>
                                    <h2>{selectedUser ? selectedUser.name : selectedGroup.name}</h2>
                                    <p className="subtext">
                                        {selectedUser 
                                            ? (onlineUsers.includes(selectedUser._id) ? "Active now" : "Away") 
                                            : `${selectedGroup.members?.length || 0} members`}
                                    </p>
                                </div>
                            </div>
                            <button className="logout-btn" onClick={logout}>
                                Leave App
                            </button>
                        </div>

                        <div className="main-chat-layout">
                            <div className="messages-wrapper">
                                <div className="messages">
                                    {messages.map((msg) => {
                                        const isSent = msg.sender?._id === user.id || msg.sender === user.id;
                                        return (
                                            <div key={msg._id} className={`message-row ${isSent ? "row-sent" : "row-received"}`}>
                                                {!isSent && msg.sender?.name && (
                                                    <span className="msg-author">{msg.sender.name}</span>
                                                )}
                                                <div className={`message-bubble ${isSent ? "bubble-sent" : "bubble-received"}`}>
                                                    <p className="msg-text">{msg.text}</p>
                                                    <div className="msg-meta">
                                                        <span>
                                                            {msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                                                        </span>
                                                        {isSent && (
                                                            <span className="status-ticks">
                                                                {msg.status === "seen" ? " • Seen" : " ✓"}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={messagesEndRef} />
                                </div>

                                <div className="input-area">
                                    <input
                                        type="text"
                                        placeholder="Write something brilliant..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                selectedGroup ? sendGroupMessage() : sendMessage();
                                            }
                                        }}
                                    />
                                    <button 
                                        className="send-btn"
                                        onClick={() => {
                                            selectedGroup ? sendGroupMessage() : sendMessage();
                                        }}
                                    >
                                        Send
                                    </button>
                                </div>
                            </div>

                            {/* Sidebar Detail for Groups (Merged seamlessly) */}
                            {selectedGroup && (
                                <div className="group-info-panel">
                                    <h3>Group Roster</h3>
                                    <div className="member-list">
                                        {selectedGroup.members?.map((member) => (
                                            <div key={member._id} className="member-card">
                                                <div className="sm-avatar">{member.name.charAt(0).toUpperCase()}</div>
                                                <span>{member.name} {member._id === user.id && "(You)"}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="empty-state">
                        <div className="empty-illustration">💬</div>
                        <h2>No Active Conversation</h2>
                        <p>Select a teammate or open a group channel to begin encrypting transmissions.</p>
                    </div>
                )}
            </div>

            {/* Custom Modal for Group Creation (Goodbye prompt!) */}
            {isModalOpen && (
                <div className="modal-backdrop">
                    <form className="modal-card" onSubmit={handleCreateGroupSubmit}>
                        <h3>Create Custom Channel</h3>
                        <div className="form-group">
                            <label>Channel Name</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Tactical Alpha" 
                                value={newGroupName}
                                onChange={(e) => setNewGroupName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Select Team Members</label>
                            <div className="modal-members-list">
                                {users.map((u) => (
                                    <div 
                                        key={u._id} 
                                        className={`modal-member-row ${selectedMembers.includes(u._id) ? "selected" : ""}`}
                                        onClick={() => toggleMemberSelection(u._id)}
                                    >
                                        <span>{u.name}</span>
                                        <div className="checkbox-fallback">
                                            {selectedMembers.includes(u._id) ? "●" : "○"}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="modal-actions">
                            <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                            <button type="submit" className="confirm-btn">Form Group</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default Chat;