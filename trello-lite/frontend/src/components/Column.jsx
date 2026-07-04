import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";

function Column({
  title,
  status,
  tasks,
  moveTask,
  onDelete,
  onEdit,
}) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item) => {
      moveTask(item.id, status);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  // Strip the existing text-based count string out if passed from parent, 
  // since we handle the styling badge cleanly below.
  const pureTitle = title.split(" (")[0];

  return (
    <div
      ref={drop}
      className={`kanban-column-node ${isOver ? "lane-drop-ready" : ""}`}
    >
      <header className="column-node-header">
        <h2 className="column-node-title">
          <span className="status-dot"></span>
          {pureTitle}
        </h2>
        <span className="task-count-pill">{tasks.length}</span>
      </header>

      <div className="column-task-stream">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={onDelete}
            onEdit={editTask => onEdit(task)}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;