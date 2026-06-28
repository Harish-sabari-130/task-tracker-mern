import { useEffect, useState } from "react";
import DashboardStats from "../components/DashboardStats";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import API from "../services/api";
import "../styles/Home.css";
import { toast } from "react-toastify";
import Footer from "../components/Footer";


function Home() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ------------------ ADD ------------------

  const addTask = async (taskData) => {
    try {
      await API.post("/tasks", taskData);
      toast.success("Task added successfully!");
      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ UPDATE ------------------

  const updateTask = async (taskData) => {
    if (taskData === null) {
      setEditingTask(null);
      return;
    }

    try {
      await API.put(`/tasks/${editingTask._id}`, taskData);
      toast.info("Task updated successfully!");
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ DELETE ------------------

  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?\n\nThis action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${id}`);
      toast.error("Task deleted successfully!");

      if (editingTask && editingTask._id === id) {
        setEditingTask(null);
      }

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ EDIT ------------------

  const editTask = (task) => {
    setEditingTask(task);
  };

  // ------------------ SEARCH + FILTER ------------------

  const filteredTasks = tasks.filter((task) => {
    const searchMatch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const filterMatch =
      filter === "All" ? true : task.status === filter;

    return searchMatch && filterMatch;
  });

  return (
  <>
    <Navbar />

    <div className="container">

      <DashboardStats tasks={tasks} />

      <section className="form-section">

        <div className="section-title">
          <h2>➕ Add New Task</h2>
          <p>Create and organize your daily work.</p>
        </div>

        <TaskForm
          onAddTask={addTask}
          onUpdateTask={updateTask}
          editingTask={editingTask}
        />

      </section>

      <section className="toolbar-section">

        <div className="section-title">
          <h2>Your Tasks</h2>
          <p>Search and filter your tasks.</p>
        </div>

        <div className="toolbar">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />

        </div>

      </section>

      <div className="task-list">

        {filteredTasks.length === 0 ? (

          <div className="empty-state">

            <h2>📭 No Tasks Found</h2>

            <p>Create a new task or change your search/filter.</p>

          </div>

        ) : (

          filteredTasks.map((task) => (

            <TaskCard
              key={task._id}
              task={task}
              onDelete={deleteTask}
              onEdit={editTask}
            />

          ))

        )}

      </div>

    </div>
    <Footer />
  </>
);
}

export default Home;