import React from 'react';
import { ClipboardList } from 'lucide-react';
import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggleComplete: (id: string) => void;
  onUpdate: (
    id: string,
    updatedFields: Partial<Pick<Todo, 'title' | 'description' | 'dueDate' | 'priority'>>
  ) => { success: boolean; errors?: Record<string, string> };
  onDelete: (id: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggleComplete,
  onUpdate,
  onDelete,
}) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state" id="empty-state">
        <ClipboardList className="empty-icon" />
        <h3>Danh sách trống</h3>
        <p>Không tìm thấy công việc nào. Hãy thêm một công việc mới hoặc điều chỉnh bộ lọc của bạn.</p>
      </div>
    );
  }

  return (
    <div className="todo-list-wrapper" id="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
