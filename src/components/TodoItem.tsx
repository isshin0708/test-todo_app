import React, { useEffect, useState } from "react";
import { Todo } from "../types";
import "./TodoItem.css";

interface Props {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

const TodoItem: React.FC<Props> = ({ todo, toggleTodo, deleteTodo }) => {
  const [isDueSoon, setIsDueSoon] = useState(false);

  useEffect(() => {
    if (!todo.dueDate) return;
    const due = new Date(todo.dueDate);
    const now = new Date();
    const diff = (due.getTime() - now.getTime()) / (1000 * 60 * 60); // 時間差
    setIsDueSoon(diff <= 24 && diff >= 0);

    // 通知
    if (diff <= 1 && diff >= 0 && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(`期限間近: ${todo.text}`);
      }
    }
  }, [todo]);

  return (
    <div
      className="todo-item"
      style={{
        backgroundColor: todo.completed ? "#d3ffd3" : isDueSoon ? "#ffd3d3" : "#fff",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span>{todo.text}</span>
      {todo.dueDate && <small>期限: {todo.dueDate}</small>}
      <button onClick={() => deleteTodo(todo.id)}>削除</button>
    </div>
  );
};

export default TodoItem;
