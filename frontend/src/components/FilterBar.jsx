import React from 'react';

export default function FilterBar({ filters, setFilters, count }) {
  const update = (field) => (e) => setFilters((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search title or description…"
        value={filters.search}
        onChange={update('search')}
      />
      <select value={filters.status} onChange={update('status')}>
        <option value="all">All statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </select>
      <select value={filters.priority} onChange={update('priority')}>
        <option value="all">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select value={filters.sortBy} onChange={update('sortBy')}>
        <option value="createdAt">Sort: newest</option>
        <option value="deadline">Sort: deadline</option>
        <option value="priority">Sort: priority</option>
        <option value="title">Sort: title</option>
      </select>
      <select value={filters.order} onChange={update('order')}>
        <option value="desc">Desc</option>
        <option value="asc">Asc</option>
      </select>
      <span className="filter-count">{count} entr{count === 1 ? 'y' : 'ies'}</span>
    </div>
  );
}
