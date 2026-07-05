export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export type FilterStatus = 'all' | 'active' | 'completed';
export type FilterPriority = 'all' | Priority;

export type SortOption =
  | 'createdAt-desc'
  | 'createdAt-asc'
  | 'dueDate-asc'
  | 'dueDate-desc'
  | 'priority-desc'
  | 'priority-asc';

export interface TodoFilters {
  status: FilterStatus;
  priority: FilterPriority;
  search: string;
}
