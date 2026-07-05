import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoForm } from '../components/TodoForm';
import { ToastProvider } from '../context/ToastContext';


const renderWithProviders = (ui: React.ReactElement) => {
  return render(<ToastProvider>{ui}</ToastProvider>);
};

describe('TodoForm Component', () => {
  it('should render form inputs and submit button', () => {
    renderWithProviders(<TodoForm onAddTodo={vi.fn()} />);

    expect(screen.getByLabelText(/Tiêu đề/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mô tả/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Hạn chót/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mức độ ưu tiên/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Thêm công việc/i })).toBeInTheDocument();
  });

  it('should show error validation when title is empty', async () => {
    const mockAddTodo = vi.fn();
    renderWithProviders(<TodoForm onAddTodo={mockAddTodo} />);

    const submitBtn = screen.getByRole('button', { name: /Thêm công việc/i });
    fireEvent.click(submitBtn);

    expect(mockAddTodo).not.toHaveBeenCalled();
    expect(screen.getByText('Tiêu đề không được để trống')).toBeInTheDocument();
  });

  it('should call onAddTodo with correct data on valid submit', () => {
    const mockAddTodo = vi.fn().mockReturnValue({ success: true });
    renderWithProviders(<TodoForm onAddTodo={mockAddTodo} />);

    const titleInput = screen.getByLabelText(/Tiêu đề/i);
    const descInput = screen.getByLabelText(/Mô tả/i);
    const submitBtn = screen.getByRole('button', { name: /Thêm công việc/i });


    fireEvent.change(titleInput, { target: { value: 'Học React' } });
    fireEvent.change(descInput, { target: { value: 'Học hooks cơ bản' } });


    fireEvent.click(submitBtn);

    expect(mockAddTodo).toHaveBeenCalledWith('Học React', 'Học hooks cơ bản', '', 'medium');


    expect(titleInput).toHaveValue('');
    expect(descInput).toHaveValue('');
  });
});
