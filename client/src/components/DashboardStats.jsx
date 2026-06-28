import {
  FiClipboard,
  FiClock,
  FiLoader,
  FiCheckCircle,
} from "react-icons/fi";

import "../styles/DashboardStats.css";

function DashboardStats({ tasks }) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: <FiClipboard />,
      color: "#1976D2",
    },
    {
      title: "Pending",
      value: pending,
      icon: <FiClock />,
      color: "#ED6C02",
    },
    {
      title: "In Progress",
      value: progress,
      icon: <FiLoader />,
      color: "#8E24AA",
    },
    {
      title: "Completed",
      value: completed,
      icon: <FiCheckCircle />,
      color: "#2E7D32",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((item, index) => (
        <div
          className="stat-card"
          key={index}
          style={{
            borderTop: `4px solid ${item.color}`,
          }}
        >
          <div
            className="stat-icon"
            style={{
              color: item.color,
            }}
          >
            {item.icon}
          </div>

          <div>
            <h4>{item.title}</h4>
            <h2>{item.value}</h2>
          </div>
        </div>
      ))}
    </section>
  );
}

export default DashboardStats;