import React, { useState } from "react";
import { Todo } from "../types";

interface Props {
  addTodo: (todo: Todo) => void;
}

const TodoForm: React.FC<Props> = ({ addTodo }) => {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<"高" | "中" | "低">("中");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      priority,
      dueDate: dueDate || undefined,
    };
    addTodo(newTodo);
    setText("");
    setPriority("中");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="タスクを入力"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value as any)}>
        <option value="高">高</option>
        <option value="中">中</option>
        <option value="低">低</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button type="submit">追加</button>
    </form>
  );
};

export default TodoForm;
