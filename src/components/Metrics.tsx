import React from 'react';
import { ListTodo, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Todo } from '../types/todo';

interface MetricsProps {
  todos: Todo[];
}

export const Metrics: React.FC<MetricsProps> = ({ todos }) => {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="metrics-grid" id="metrics-dashboard">
      <div className="metric-card" id="metric-total">
        <div className="metric-icon-wrapper total">
          <ListTodo size={24} />
        </div>
        <div className="metric-details">
          <h3>Tổng số công việc</h3>
          <p className="metric-number">{total}</p>
        </div>
      </div>

      <div className="metric-card" id="metric-completed">
        <div className="metric-icon-wrapper completed">
          <CheckCircle2 size={24} />
        </div>
        <div className="metric-details">
          <h3>Đã hoàn thành</h3>
          <p className="metric-number">{completed}</p>
        </div>
      </div>

      <div className="metric-card" id="metric-pending">
        <div className="metric-icon-wrapper pending">
          <AlertCircle size={24} />
        </div>
        <div className="metric-details">
          <h3>Cần thực hiện</h3>
          <p className="metric-number">{pending}</p>
        </div>
      </div>
    </div>
  );
};
