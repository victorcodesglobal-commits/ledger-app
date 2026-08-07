import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import client from '../api/client';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';
import FilterBar from '../components/FilterBar.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: '',
    sortBy: 'createdAt',
    order: 'desc',
  });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.status !== 'all') params.status = filters.status;
      if (filters.priority !== 'all') params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const { data } = await client.get('/tasks', { params });
      setTasks(data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your tasks.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const debounce = setTimeout(fetchTasks, filters.search ? 300 : 0);
    return () => clearTimeout(debounce);
  }, [fetchTasks, filters.search]);

  const handleCreate = async (form) => {
    const { data } = await client.post('/tasks', form);
    setTasks((prev) => [data.task, ...prev]);
  };

  const handleStatusChange = async (task, status) => {
    const { data } = await client.put(`/tasks/${task._id}`, { status });
    setTasks((prev) => prev.map((t) => (t._id === task._id ? data.task : t)));
  };

  const handleToggleComplete = (task) =>
    handleStatusChange(task, task.status === 'completed' ? 'pending' : 'completed');

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    await client.delete(`/tasks/${task._id}`);
    setTasks((prev) => prev.filter((t) => t._id !== task._id));
  };

  const count = useMemo(() => tasks.length, [tasks]);

  return (
    <div className="app-shell">
      <div className="topbar">
        <div>
          <h1>Ledger</h1>
          <div className="who">Signed in as {user?.name}</div>
        </div>
        <button className="btn btn-ghost" onClick={logout} type="button">
          Log out
        </button>
      </div>

      <TaskForm onCreate={handleCreate} />

      <FilterBar filters={filters} setFilters={setFilters} count={count} />

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading-state">Turning the pages…</div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <h3>The page is blank</h3>
          <p>Add your first task above to start the ledger.</p>
        </div>
      ) : (
        <div className="ledger">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onStatusChange={handleStatusChange}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
