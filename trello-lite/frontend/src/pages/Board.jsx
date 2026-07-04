import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Column from "../components/Column";
import "./Board.css";
import socket from "../socket";

function Board() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [projectTitle, setProjectTitle] = useState("Loading Node...");

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks/${projectId}`);
      setTasks(res.data);
    } catch (error) {
      console.error("Task fetch exception:", error);
    }
  };

  const fetchProjectMeta = async () => {
    try {
      const res = await API.get(`/projects`);
      const currentProj = res.data.find((p) => p._id === projectId);
      if (currentProj) setProjectTitle(currentProj.title);
    } catch (error) {
      console.error("Meta validation exception:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjectMeta();

    socket.on("taskUpdated", fetchTasks);
    return () => {
      socket.off("taskUpdated");
    };
  }, [projectId]);

  const createTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await API.post("/tasks", {
        title: title.trim(),
        projectId,
      });
      setTitle("");
      fetchTasks();
    } catch (error) {
      console.error("Task creation error:", error);
    }
  };

  const moveTask = async (taskId, newStatus) => {
    try {
      await API.put(`/tasks/${taskId}/status`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error("Task routing exception:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Task purging termination failed:", error);
    }
  };

  const editTask = async (task) => {
    // Elegant custom layout wrapper fallback instead of standard UI breaking alert frames
    const newTitle = prompt("Modify target task parameters:", task.title);
    if (!newTitle || !newTitle.trim()) return;

    try {
      await API.put(`/tasks/${task._id}`, { title: newTitle.trim() });
      fetchTasks();
    } catch (error) {
      console.error("Task refactoring mutation exception:", error);
    }
  };

  const todoTasks = tasks.filter((task) => task.status === "todo");
  const progressTasks = tasks.filter((task) => task.status === "inprogress");
  const doneTasks = tasks.filter((task) => task.status === "done");

  return (
    <div className="board-viewport">
      {/* Editorial System Header */}
      <header className="board-header">
        <div className="nav-navigation-zone">
          <button className="back-matrix-btn" onClick={() => navigate("/projects")}>
            ← Back to Workspaces
          </button>
          <span className="matrix-delimiter">//</span>
          <span className="active-node-badge">NODE: {projectId?.substring(0, 8)}</span>
        </div>

        <div className="board-title-block">
          <h1 className="board-headline">{projectTitle}</h1>
          <p className="board-subtitle">Real-time status grid synchronized via secure websocket pipelines.</p>
        </div>

        {/* Input Docking Hub */}
        <form className="task-dock-form" onSubmit={createTask}>
          <div className="input-container-inner">
            <span className="terminal-prompt-icon">_</span>
            <input
              type="text"
              placeholder="Initialize new task specification..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button type="submit" className="task-submit-trigger">
            Commit Task
          </button>
        </form>
      </header>

      {/* Main Kanban Pipeline Matrix */}
      <div className="kanban-matrix-canvas">
        <Column
          title="Backlog Master"
          status="todo"
          count={todoTasks.length}
          tasks={todoTasks}
          moveTask={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          className="column-node-todo"
        />

        <Column
          title="Active Execution"
          status="inprogress"
          count={progressTasks.length}
          tasks={progressTasks}
          moveTask={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          className="column-node-progress"
        />

        <Column
          title="Terminated / Verified"
          status="done"
          count={doneTasks.length}
          tasks={doneTasks}
          moveTask={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          className="column-node-done"
        />
      </div>
    </div>
  );
}

export default Board;