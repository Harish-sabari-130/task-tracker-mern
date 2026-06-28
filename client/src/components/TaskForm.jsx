import { useState, useEffect } from "react";
import { FiPlus, FiEdit2, FiX } from "react-icons/fi";
import "../styles/TaskForm.css";

function TaskForm({ onAddTask, onUpdateTask, editingTask }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Low",
    dueDate: "",
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate.split("T")[0],
      });
    } else {
      clearForm();
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setFormData({
      title: "",
      description: "",
      status: "Pending",
      priority: "Low",
      dueDate: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingTask) {
      onUpdateTask(formData);
    } else {
      onAddTask(formData);
    }

    clearForm();
  };

  const handleCancel = () => {
    clearForm();
    onUpdateTask(null);
  };

  return (
    <div className="task-form-card">

      <form className="task-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <div className="form-row">

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

        </div>

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          required
        />

        <div className="button-group">

          <button
            type="submit"
            className="primary-btn"
          >
            {editingTask ? (
              <>
                <FiEdit2 /> Update Task
              </>
            ) : (
              <>
                <FiPlus /> Add Task
              </>
            )}
          </button>

          {editingTask && (
            <button
              type="button"
              className="secondary-btn"
              onClick={handleCancel}
            >
              <FiX /> Cancel
            </button>
          )}

        </div>

      </form>

    </div>
  );
}

export default TaskForm;