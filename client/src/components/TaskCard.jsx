import {
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiFlag,
  FiCheckCircle,
} from "react-icons/fi";

import "../styles/TaskCard.css";

function TaskCard({ task, onDelete, onEdit }) {
  const priorityClass = task.priority.toLowerCase().replace(" ", "-");
  const statusClass = task.status.toLowerCase().replace(" ", "-");

  return (
    <div className="task-card">

      <div className="card-header">

        <h2>{task.title}</h2>

        <span className={`priority ${priorityClass}`}>
          <FiFlag />
          {task.priority}
        </span>

      </div>

      <p className="description">
        {task.description}
      </p>

      <div className="status-row">

        <span className={`status ${statusClass}`}>
          <FiCheckCircle />
          {task.status}
        </span>

        <span className="date">
          <FiCalendar />

          {new Date(task.dueDate).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>

      </div>

      <div className="buttons">

        <button
          className="edit-btn"
          onClick={() => onEdit(task)}
        >
          <FiEdit2 />
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task._id)}
        >
          <FiTrash2 />
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;