function FilterBar({ filter, setFilter }) {
  return (
    <select
      className="filter-box"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option value="All">All Tasks</option>
      <option value="Pending">Pending</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>
  );
}

export default FilterBar;