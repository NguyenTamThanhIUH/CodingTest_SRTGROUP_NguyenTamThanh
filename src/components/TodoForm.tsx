import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import type { Priority } from '../types/todo';
import { useToast } from '../context/ToastContext';
import { validateTodoInput, type ValidationError } from '../utils/validation';

interface TodoFormProps {
  onAddTodo: (title: string, description: string, dueDate: string, priority: Priority) => {
    success: boolean;
    errors?: Record<string, string>;
  };
}

export const TodoForm: React.FC<TodoFormProps> = ({ onAddTodo }) => {
  const { addToast } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [errors, setErrors] = useState<ValidationError>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();


    const validationErrors = validateTodoInput(title, description, dueDate, priority);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      addToast('Vui lòng kiểm tra lại thông tin nhập vào', 'error');
      return;
    }


    setErrors({});


    const result = onAddTodo(title, description, dueDate, priority);

    if (result.success) {
      addToast('Đã thêm công việc mới thành công!', 'success');

      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
    } else if (result.errors) {
      setErrors(result.errors);
      addToast(result.errors.general || 'Thêm công việc thất bại', 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form" id="todo-form">
      <h2>Thêm công việc mới</h2>

      <div className="form-group">
        <label htmlFor="todo-title">Tiêu đề *</label>
        <input
          type="text"
          id="todo-title"
          className="form-input"
          placeholder="Nhập tiêu đề công việc..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
          }}
          maxLength={100}
        />
        {errors.title && <span className="form-error" id="title-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="todo-description">Mô tả chi tiết</label>
        <textarea
          id="todo-description"
          className="form-textarea"
          placeholder="Nhập mô tả chi tiết công việc..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          maxLength={500}
        />
        {errors.description && <span className="form-error" id="desc-error">{errors.description}</span>}
      </div>

      <div className="form-row-grid">
        <div className="form-group">
          <label htmlFor="todo-due-date">Hạn chót</label>
          <input
            type="date"
            id="todo-due-date"
            className="form-input"
            value={dueDate}
            onChange={(e) => {
              setDueDate(e.target.value);
              if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: undefined }));
            }}
          />
          {errors.dueDate && <span className="form-error" id="due-date-error">{errors.dueDate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="todo-priority">Mức độ ưu tiên</label>
          <select
            id="todo-priority"
            className="form-select"
            value={priority}
            onChange={(e) => {
              setPriority(e.target.value as Priority);
              if (errors.priority) setErrors((prev) => ({ ...prev, priority: undefined }));
            }}
          >
            <option value="low">Thấp</option>
            <option value="medium">Trung bình</option>
            <option value="high">Cao</option>
          </select>
          {errors.priority && <span className="form-error" id="priority-error">{errors.priority}</span>}
        </div>

        <div className="form-group" style={{ justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" style={{ height: '42px' }} id="add-todo-btn">
            <PlusCircle size={18} />
            Thêm công việc
          </button>
        </div>
      </div>
    </form>
  );
};
