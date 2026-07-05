import type { Priority } from '../types/todo';

export interface ValidationError {
  title?: string;
  description?: string;
  dueDate?: string;
  priority?: string;
}

export function validateTodoInput(
  title: string,
  description: string,
  dueDate: string,
  priority: string
): ValidationError {
  const errors: ValidationError = {};


  if (!title || title.trim() === '') {
    errors.title = 'Tiêu đề không được để trống';
  } else if (title.trim().length < 3) {
    errors.title = 'Tiêu đề phải có ít nhất 3 ký tự';
  } else if (title.length > 100) {
    errors.title = 'Tiêu đề không được vượt quá 100 ký tự';
  }


  if (description && description.length > 500) {
    errors.description = 'Mô tả không được vượt quá 500 ký tự';
  }


  if (dueDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(dueDate) || isNaN(new Date(dueDate).getTime())) {
      errors.dueDate = 'Định dạng ngày không hợp lệ';
    } else if (dueDate < todayStr) {
      errors.dueDate = 'Hạn chót không được nằm trong quá khứ';
    }
  }


  const validPriorities: Priority[] = ['low', 'medium', 'high'];
  if (!priority || !validPriorities.includes(priority as Priority)) {
    errors.priority = 'Mức độ ưu tiên không hợp lệ';
  }

  return errors;
}
