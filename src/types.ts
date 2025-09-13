export interface Todo {
    id: number;
    text: string;
    completed: boolean;
    priority: "高" | "中" | "低";
    dueDate?: string; // ISO文字列
  }
  