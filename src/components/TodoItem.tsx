import React, { useState } from 'react';
import { Edit2, Trash2, Calendar, Check, X, AlertTriangle } from 'lucide-react';
import type { Todo, Priority } from '../types/todo';
import { useToast } from '../context/ToastContext';
import { validateTodoInput, type ValidationError } from '../utils/validation';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onUpdate: (
    id: string,
    updatedFields: Partial<Pick<Todo, 'title' | 'description' | 'dueDate' | 'priority'>>
  ) => { success: boolean; errors?: Record<string, string> };
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggleComplete,
  onUpdate,
  onDelete,
}) => {
  const { addToast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [errors, setErrors] = useState<ValidationError>({});


  const checkIsOverdue = (): boolean => {
    if (!todo.dueDate || todo.completed) return false;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    return todo.dueDate < todayStr;
  };

  const isOverdue = checkIsOverdue();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();


    const validationErrors = validateTodoInput(editTitle, editDesc, editDueDate, editPriority);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      addToast('Thông tin chỉnh sửa không hợp lệ', 'error');
      return;
    }

    setErrors({});

    const result = onUpdate(todo.id, {
      title: editTitle,
      description: editDesc,
      dueDate: editDueDate,
      priority: editPriority,
    });

    if (result.success) {
      setIsEditing(false);
      addToast('Đã cập nhật công việc!', 'success');
    } else if (result.errors) {
      setErrors(result.errors);
      addToast(result.errors.general || 'Cập nhật công việc thất bại', 'error');
    }
  };

  const handleCancel = () => {

    setEditTitle(todo.title);
    setEditDesc(todo.description);
    setEditDueDate(todo.dueDate);
    setEditPriority(todo.priority);
    setErrors({});
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa công việc "${todo.title}"?`)) {
      onDelete(todo.id);
      addToast('Đã xóa công việc thành công', 'success');
    }
  };


  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const priorityLabel = (p: Priority) => {
    switch (p) {
      case 'high': return 'Cao';
      case 'medium': return 'Trung bình';
      case 'low': return 'Thấp';
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item editing" id={`todo-item-edit-${todo.id}`}>
        <form onSubmit={handleSave} className="edit-form">
          <div className="form-group">
            <label htmlFor={`edit-title-${todo.id}`}>Tiêu đề *</label>
            <input
              type="text"
              id={`edit-title-${todo.id}`}
              className="form-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              maxLength={100}
              autoFocus
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor={`edit-desc-${todo.id}`}>Mô tả chi tiết</label>
            <textarea
              id={`edit-desc-${todo.id}`}
              className="form-textarea"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              maxLength={500}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-row-grid">
            <div className="form-group">
              <label htmlFor={`edit-due-${todo.id}`}>Hạn chót</label>
              <input
                type="date"
                id={`edit-due-${todo.id}`}
                className="form-input"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
              />
              {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor={`edit-priority-${todo.id}`}>Mức độ ưu tiên</label>
              <select
                id={`edit-priority-${todo.id}`}
                className="form-select"
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value as Priority)}
              >
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
              </select>
            </div>

            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: '8px' }}>
              <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }} aria-label="Lưu">
                <Check size={16} />
                Lưu
              </button>
              <button type="button" onClick={handleCancel} className="btn btn-secondary" style={{ flexGrow: 1 }} aria-label="Hủy">
                <X size={16} />
                Hủy
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`} id={`todo-item-${todo.id}`}>
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          className="checkbox-custom"
          aria-label={`Đánh dấu hoàn thành: ${todo.title}`}
          id={`todo-checkbox-${todo.id}`}
        />
      </div>

      <div className="todo-content">
        <div className="todo-item-header">
          <h3 className="todo-title">{todo.title}</h3>
          <span className={`badge badge-priority-${todo.priority}`}>
            {priorityLabel(todo.priority)}
          </span>
        </div>

        {todo.description && <p className="todo-desc">{todo.description}</p>}

        <div className="todo-meta-row">
          {todo.dueDate && (
            <div className={`due-date-wrapper ${isOverdue ? 'overdue' : ''}`}>
              <Calendar className="due-icon" />
              <span>Hạn chót: {formatDate(todo.dueDate)}</span>
              {isOverdue && (
                <span className="due-date-wrapper overdue" style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', marginLeft: '4px' }}>
                  <AlertTriangle size={12} /> (Quá hạn)
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="icon-btn edit"
          title="Chỉnh sửa công việc"
          aria-label="Chỉnh sửa công việc"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={handleDelete}
          className="icon-btn delete"
          title="Xóa công việc"
          aria-label="Xóa công việc"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};
