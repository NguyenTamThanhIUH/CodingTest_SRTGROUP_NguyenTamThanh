import { describe, it, expect } from 'vitest';
import { validateTodoInput } from '../utils/validation';

describe('validateTodoInput helper', () => {
  it('should return no errors for valid input', () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    const tomorrowStr = today.toISOString().split('T')[0];

    const errors = validateTodoInput(
      'Học ReactJS',
      'Học cơ bản về React, Components, Hooks',
      tomorrowStr,
      'high'
    );

    expect(Object.keys(errors).length).toBe(0);
  });

  it('should return error if title is empty or only whitespace', () => {
    const errorsEmpty = validateTodoInput('', 'Mô tả', '', 'medium');
    const errorsSpaces = validateTodoInput('   ', 'Mô tả', '', 'medium');

    expect(errorsEmpty.title).toBe('Tiêu đề không được để trống');
    expect(errorsSpaces.title).toBe('Tiêu đề không được để trống');
  });

  it('should return error if title is too short', () => {
    const errors = validateTodoInput('Ab', 'Mô tả', '', 'medium');
    expect(errors.title).toBe('Tiêu đề phải có ít nhất 3 ký tự');
  });

  it('should return error if title exceeds 100 characters', () => {
    const longTitle = 'a'.repeat(101);
    const errors = validateTodoInput(longTitle, 'Mô tả', '', 'medium');
    expect(errors.title).toBe('Tiêu đề không được vượt quá 100 ký tự');
  });

  it('should return error if description exceeds 500 characters', () => {
    const longDesc = 'a'.repeat(501);
    const errors = validateTodoInput('Tiêu đề hợp lệ', longDesc, '', 'medium');
    expect(errors.description).toBe('Mô tả không được vượt quá 500 ký tự');
  });

  it('should return error if due date is in the past', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const errors = validateTodoInput('Tiêu đề hợp lệ', 'Mô tả', yesterdayStr, 'medium');
    expect(errors.dueDate).toBe('Hạn chót không được nằm trong quá khứ');
  });

  it('should return error if priority is invalid', () => {
    const errors = validateTodoInput('Tiêu đề hợp lệ', 'Mô tả', '', 'invalid-priority');
    expect(errors.priority).toBe('Mức độ ưu tiên không hợp lệ');
  });
});
