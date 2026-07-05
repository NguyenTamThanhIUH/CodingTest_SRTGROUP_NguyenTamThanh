import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTodos } from '../hooks/useTodos';

describe('useTodos custom hook', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('should initialize with an empty array of todos', () => {
    const { result } = renderHook(() => useTodos());
    expect(result.current.todos).toEqual([]);
  });

  it('should add a new todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      const res = result.current.addTodo('Học ReactJS', 'Học hooks', '', 'medium');
      expect(res.success).toBe(true);
    });

    expect(result.current.todos.length).toBe(1);
    expect(result.current.todos[0]).toMatchObject({
      title: 'Học ReactJS',
      description: 'Học hooks',
      priority: 'medium',
      completed: false,
    });
    expect(result.current.todos[0].id).toBeDefined();
  });

  it('should not add a todo with invalid input', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      const res = result.current.addTodo('', '', '', 'medium');
      expect(res.success).toBe(false);
      expect(res.errors?.title).toBeDefined();
    });

    expect(result.current.todos.length).toBe(0);
  });

  it('should update an existing todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Học ReactJS', 'Học hooks', '', 'medium');
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      const res = result.current.updateTodo(todoId, {
        title: 'Học Vite',
        priority: 'high',
      });
      expect(res.success).toBe(true);
    });

    expect(result.current.todos[0].title).toBe('Học Vite');
    expect(result.current.todos[0].priority).toBe('high');
    expect(result.current.todos[0].description).toBe('Học hooks'); // unchanged
  });

  it('should toggle a todo complete status', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Học ReactJS', 'Học hooks', '', 'medium');
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.toggleTodoComplete(todoId);
    });

    expect(result.current.todos[0].completed).toBe(true);

    act(() => {
      result.current.toggleTodoComplete(todoId);
    });

    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should delete a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Học ReactJS', 'Học hooks', '', 'medium');
    });

    const todoId = result.current.todos[0].id;
    expect(result.current.todos.length).toBe(1);

    act(() => {
      result.current.deleteTodo(todoId);
    });

    expect(result.current.todos.length).toBe(0);
  });
});
