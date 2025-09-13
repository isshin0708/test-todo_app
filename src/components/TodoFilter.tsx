import React from "react";

interface Props {
  filter: "all" | "completed" | "active";
  setFilter: (f: "all" | "completed" | "active") => void;
  search: string;
  setSearch: (s: string) => void;
}

const TodoFilter: React.FC<Props> = ({ filter, setFilter, search, setSearch }) => {
  return (
    <div className="todo-filter">
      <input
        type="text"
        placeholder="検索..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>全て</button>
      <button onClick={() => setFilter("active")} className={filter === "active" ? "active" : ""}>未完了</button>
      <button onClick={() => setFilter("completed")} className={filter === "completed" ? "active" : ""}>完了</button>
    </div>
  );
};

export default TodoFilter;
