import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Projects.css";

function Projects() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const user = JSON.parse(localStorage.getItem("user"));

    const fetchProjects = async () => {
        try {
            const res = await API.get("/projects");
            setProjects(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const createProject = async (e) => {
        e.preventDefault();
        if (!title) return;

        try {
            await API.post("/projects", { title, description });
            setTitle("");
            setDescription("");
            fetchProjects();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteProject = async (id, e) => {
        e.stopPropagation(); // Prevents accidental navigation
        try {
            await API.delete(`/projects/${id}`);
            fetchProjects();
        } catch (error) {
            console.error(error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="workspace-layout">
            {/* Sidebar / Control Panel */}
            <aside className="control-sidebar">
                <div className="brand-badge">SYSTEM // CORE</div>
                
                <div className="user-profile-zone">
                    <div className="avatar-placeholder">
                        {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div className="user-meta">
                        <span className="user-name">{user?.name || "Active Session"}</span>
                        <span className="user-role-pill">{user?.role || "Operator"}</span>
                    </div>
                </div>

                {user?.role === "admin" && (
                    <form className="forge-panel" onSubmit={createProject}>
                        <div className="panel-accent-header">
                            <h3>Initialize Workspace</h3>
                        </div>
                        <div className="input-group">
                            <label htmlFor="proj-title">Project Title</label>
                            <input
                                id="proj-title"
                                type="text"
                                placeholder="e.g., Crypt Shield Aggregator"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                autoComplete="off"
                            />
                        </div>
                        <div className="input-group">
                            <label htmlFor="proj-desc">Scope Description</label>
                            <textarea
                                id="proj-desc"
                                rows="5"
                                placeholder="Outline objectives, constraints, and dependencies..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="action-trigger-btn">
                            Deploy Project
                        </button>
                    </form>
                )}

                <button className="system-exit-btn" onClick={logout}>
                    <span className="exit-icon">⊙</span> Terminate Session
                </button>
            </aside>

            {/* Main Project Board Canvas */}
            <main className="canvas-viewport">
                <header className="canvas-header">
                    <div className="title-block">
                        <h1>Workspaces</h1>
                        <p className="subtitle">Active operational nodes mapping ongoing infrastructure deployments.</p>
                    </div>
                    <div className="system-telemetry">
                        <span className="telemetry-node">Nodes: {projects.length}</span>
                    </div>
                </header>

                {projects.length === 0 ? (
                    <div className="empty-manifest">
                        <div className="ghost-icon">∅</div>
                        <h3>No Active Deployments</h3>
                        <p>Your manifest is clear. Use the control sidebar to provision a new project framework.</p>
                    </div>
                ) : (
                    <div className="matrix-grid">
                        {projects.map((project, index) => (
                            <article 
                                key={project._id || index} 
                                className="matrix-card"
                                onClick={() => navigate(`/board/${project._id}`)}
                            >
                                <div className="card-index">{(index + 1).toString().padStart(2, '0')}</div>
                                <div className="card-body">
                                    <h3 className="card-title">{project.title}</h3>
                                    <p className="card-description">
                                        {project.description || "No supplemental details documented for this workspace node."}
                                    </p>
                                </div>
                                <footer className="card-actions">
                                    <span className="action-indicator">Access Board →</span>
                                    {user?.role === "admin" && (
                                        <button
                                            className="card-purge-btn"
                                            onClick={(e) => deleteProject(project._id, e)}
                                            title="Purge workspace node"
                                        >
                                            Purge
                                        </button>
                                    )}
                                </footer>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Projects;