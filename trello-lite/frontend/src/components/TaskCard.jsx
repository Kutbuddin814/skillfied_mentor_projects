import { useDrag } from "react-dnd";
import { Pencil, Trash2 } from "lucide-react";

function TaskCard({
  task,
  onDelete,
  onEdit,
}) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task._id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`interactive-task-node ${isDragging ? "node-dragging" : ""}`}
    >
      <div className="task-content-wrapper">
        <p className="task-title-text">{task.title}</p>
      </div>

      <div className="task-actions-toolbar">
        <button
          className="toolbar-action-btn edit-action"
          onClick={() => onEdit(task)}
          title="Refactor parameters"
        >
          <Pencil size={13} />
        </button>

        {user?.role === "admin" && (
          <button
            className="toolbar-action-btn purge-action"
            onClick={() => onDelete(task._id)}
            title="Purge record"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskCard;