import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import type { FilterStatus, FilterPriority, SortOption, TodoFilters } from '../types/todo';

interface FilterBarProps {
  filters: TodoFilters;
  onChangeFilters: (filters: TodoFilters) => void;
  sortOption: SortOption;
  onChangeSortOption: (sortOption: SortOption) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onChangeFilters,
  sortOption,
  onChangeSortOption,
}) => {
  const [localSearch, setLocalSearch] = useState(filters.search);

  useEffect(() => {
    setLocalSearch(filters.search);
  }, [filters.search]);


  useEffect(() => {
    const handler = setTimeout(() => {
      if (localSearch !== filters.search) {
        onChangeFilters({
          ...filters,
          search: localSearch,
        });
      }
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [localSearch, onChangeFilters, filters]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeFilters({
      ...filters,
      status: e.target.value as FilterStatus,
    });
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeFilters({
      ...filters,
      priority: e.target.value as FilterPriority,
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeSortOption(e.target.value as SortOption);
  };

  return (
    <div className="toolbar" id="filter-bar">
      <div className="search-bar-wrapper">
        <Search className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Tìm kiếm công việc theo tiêu đề hoặc mô tả..."
          value={localSearch}
          onChange={handleSearchChange}
          aria-label="Tìm kiếm công việc"
          id="search-input"
        />
      </div>

      <div className="filters-row">
        <div className="filters-group">
          <div className="filter-select-wrapper">
            <label htmlFor="filter-status">Trạng thái:</label>
            <select
              id="filter-status"
              className="filter-select"
              value={filters.status}
              onChange={handleStatusChange}
            >
              <option value="all">Tất cả</option>
              <option value="active">Chưa hoàn thành</option>
              <option value="completed">Đã hoàn thành</option>
            </select>
          </div>

          <div className="filter-select-wrapper">
            <label htmlFor="filter-priority">Độ ưu tiên:</label>
            <select
              id="filter-priority"
              className="filter-select"
              value={filters.priority}
              onChange={handlePriorityChange}
            >
              <option value="all">Tất cả độ ưu tiên</option>
              <option value="high">Cao</option>
              <option value="medium">Trung bình</option>
              <option value="low">Thấp</option>
            </select>
          </div>
        </div>

        <div className="filter-select-wrapper">
          <label htmlFor="sort-options">Sắp xếp:</label>
          <select
            id="sort-options"
            className="filter-select"
            value={sortOption}
            onChange={handleSortChange}
          >
            <option value="createdAt-desc">Ngày tạo: Mới nhất</option>
            <option value="createdAt-asc">Ngày tạo: Cũ nhất</option>
            <option value="dueDate-asc">Hạn chót: Sắp tới hạn</option>
            <option value="dueDate-desc">Hạn chót: Xa nhất</option>
            <option value="priority-desc">Ưu tiên: Cao đến Thấp</option>
            <option value="priority-asc">Ưu tiên: Thấp đến Cao</option>
          </select>
        </div>
      </div>
    </div>
  );
};
