import { useState, useMemo } from 'react';
import { CheckSquare } from 'lucide-react';
import './App.css';
import { useTodos } from './hooks/useTodos';
import { ThemeToggle } from './components/ThemeToggle';
import { Metrics } from './components/Metrics';
import { TodoForm } from './components/TodoForm';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';
import { Pagination } from './components/Pagination';
import type { TodoFilters, SortOption } from './types/todo';

const ITEMS_PER_PAGE = 5;

function App() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodoComplete } = useTodos();


  const [filters, setFilters] = useState<TodoFilters>({
    status: 'all',
    priority: 'all',
    search: '',
  });


  const [sortOption, setSortOption] = useState<SortOption>('createdAt-desc');


  const [currentPage, setCurrentPage] = useState(1);


  const filteredAndSortedTodos = useMemo(() => {
    let result = [...todos];


    if (filters.status === 'active') {
      result = result.filter((todo) => !todo.completed);
    } else if (filters.status === 'completed') {
      result = result.filter((todo) => todo.completed);
    }


    if (filters.priority !== 'all') {
      result = result.filter((todo) => todo.priority === filters.priority);
    }


    if (filters.search.trim() !== '') {
      const query = filters.search.toLowerCase().trim();
      result = result.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          todo.description.toLowerCase().includes(query)
      );
    }


    result.sort((a, b) => {
      switch (sortOption) {
        case 'createdAt-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'createdAt-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'dueDate-asc': {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        case 'dueDate-desc': {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
        }
        case 'priority-desc': {
          const priorityWeight = { high: 3, medium: 2, low: 1 };
          return priorityWeight[b.priority] - priorityWeight[a.priority];
        }
        case 'priority-asc': {
          const priorityWeight = { high: 3, medium: 2, low: 1 };
          return priorityWeight[a.priority] - priorityWeight[b.priority];
        }
        default:
          return 0;
      }
    });

    return result;
  }, [todos, filters, sortOption]);


  const totalItems = filteredAndSortedTodos.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);


  const activePage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));

  const paginatedTodos = useMemo(() => {
    const startIndex = (activePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedTodos.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedTodos, activePage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (newFilters: TodoFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand-section">
          <CheckSquare className="logo-icon" />
          <h1 className="app-title">TaskFlow</h1>
        </div>
        <ThemeToggle />
      </header>


      <Metrics todos={todos} />


      <main className="todo-card">

        <TodoForm onAddTodo={addTodo} />


        <FilterBar
          filters={filters}
          onChangeFilters={handleFilterChange}
          sortOption={sortOption}
          onChangeSortOption={setSortOption}
        />


        <TodoList
          todos={paginatedTodos}
          onToggleComplete={toggleTodoComplete}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />


        <Pagination
          currentPage={activePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </main>
    </div>
  );
}

export default App;
