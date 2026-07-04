import { useEffect, useState } from "react";
import { Shield, Trash2, Users, UserCheck, ShieldAlert, Award } from "lucide-react";
import { toast } from "react-toastify";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to sync system users.");
    }
  };

  const changeRole = async (id, role) => {
    setLoadingId(id);
    try {
      await API.put(
        `/admin/users/${id}/role`,
        { role },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success(`Access level adjusted to ${role}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Unauthorized privilege alteration attempt.");
    } finally {
      setLoadingId(null);
    }
  };

  const deleteUser = async (id, name) => {
    if (!window.confirm(`Are you sure you want to permanently erase ${name}'s account profile?`)) return;

    try {
      await API.delete(`/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      toast.dark("User identity purged from server storage arrays.");
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to execute deletion cascade.");
    }
  };

  // Human-crafted helper to style role elements elegantly
  const getRoleBadge = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return <span className="role-pill pill-admin"><ShieldAlert size={12} />Admin</span>;
      case "moderator":
        return <span className="role-pill pill-mod"><Award size={12} />Mod</span>;
      default:
        return <span className="role-pill pill-user"><UserCheck size={12} />User</span>;
    }
  };

  return (
    <div className="admin-dashboard-root">
      <Navbar />

      <div className="admin-container">
        {/* Core Administrative Hero Header */}
        <div className="admin-panel-header">
          <div className="title-area-block">
            <div className="admin-icon-shield">
              <Shield size={22} />
            </div>
            <div>
              <h1>Control Center</h1>
              <p>Oversee registered engineers, manage authorizations, and coordinate space parameters.</p>
            </div>
          </div>
          <div className="admin-stats-pill">
            <Users size={16} />
            <span>{users.length} Identities Managed</span>
          </div>
        </div>

        {/* High-End Clean Table Environment */}
        <div className="table-responsive-wrapper">
          <table className="premium-admin-table">
            <thead>
              <tr>
                <th>Profile Identity</th>
                <th>Electronic Mail Address</th>
                <th>Active Role</th>
                <th>Authorization Control</th>
                <th className="text-center-align">Purge Identity</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className={loadingId === user._id ? "row-processing" : ""}>
                  {/* Name column featuring beautiful custom visual styling */}
                  <td className="identity-cell-profile">
                    <div className="avatar-placeholder-circle">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="user-display-name">{user.name}</span>
                  </td>
                  
                  <td className="email-cell-profile">{user.email}</td>
                  
                  <td>{getRoleBadge(user.role)}</td>
                  
                  <td>
                    <div className="custom-select-wrapper-box">
                      <select
                        value={user.role}
                        disabled={loadingId === user._id}
                        onChange={(e) => changeRole(user._id, e.target.value)}
                      >
                        <option value="user">User Status</option>
                        <option value="moderator">Moderator Privileges</option>
                        <option value="admin">Full Admin Rights</option>
                      </select>
                    </div>
                  </td>
                  
                  <td className="text-center-align">
                    <button
                      className="action-delete-btn"
                      aria-label="Delete User"
                      disabled={loadingId === user._id}
                      onClick={() => deleteUser(user._id, user.name)}
                    >
                      <Trash2 size={16} />
                      <span>Erase</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;