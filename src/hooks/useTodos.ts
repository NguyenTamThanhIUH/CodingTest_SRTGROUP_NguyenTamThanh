import { useLocalStorage } from './useLocalStorage';
import type { Todo, Priority } from '../types/todo';
import { validateTodoInput } from '../utils/validation';

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos-list', []);


  const generateId = (): string => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
  };


  const addTodo = (
    title: string,
    description: string,
    dueDate: string,
    priority: Priority
  ): { success: boolean; errors?: Record<string, string> } => {
    const validationErrors = validateTodoInput(title, description, dueDate, priority);

    if (Object.keys(validationErrors).length > 0) {
      return { success: false, errors: validationErrors as Record<string, string> };
    }

    const newTodo: Todo = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    return { success: true };
  };


  const updateTodo = (
    id: string,
    updatedFields: Partial<Pick<Todo, 'title' | 'description' | 'dueDate' | 'priority'>>
  ): { success: boolean; errors?: Record<string, string> } => {

    const currentTodo = todos.find(t => t.id === id);
    if (!currentTodo) {
      return { success: false, errors: { general: 'Không tìm thấy công việc cần cập nhật' } };
    }

    const mergedTitle = updatedFields.title !== undefined ? updatedFields.title : currentTodo.title;
    const mergedDesc = updatedFields.description !== undefined ? updatedFields.description : currentTodo.description;
    const mergedDueDate = updatedFields.dueDate !== undefined ? updatedFields.dueDate : currentTodo.dueDate;
    const mergedPriority = updatedFields.priority !== undefined ? updatedFields.priority : currentTodo.priority;

    const validationErrors = validateTodoInput(mergedTitle, mergedDesc, mergedDueDate, mergedPriority);
    if (Object.keys(validationErrors).length > 0) {
      return { success: false, errors: validationErrors as Record<string, string> };
    }

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
            ...todo,
            ...updatedFields,
            title: mergedTitle.trim(),
            description: mergedDesc.trim(),
          }
          : todo
      )
    );
    return { success: true };
  };


  const deleteTodo = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };


  const toggleTodoComplete = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodoComplete,
  };
}
