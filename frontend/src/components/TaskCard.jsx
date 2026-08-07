import React from 'react';

const fmtDate = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const isOverdue = (iso, status) => {
  if (!iso || status === 'completed') return false;
  return new Date(iso) < new Date(new Date().toDateString());
};

export default function TaskCard({ task, onToggleComplete, onStatusChange, onDelete }) {
  const overdue = isOverdue(task.deadline, task.status);

  return (
    <div className={`ledger-row ${task.status === 'completed' ? 'completed' : ''}`}>
      <button
        className={`stamp ${task.status === 'completed' ? 'done' : ''}`}
        onClick={() => onToggleComplete(task)}
        title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
        type="button"
      >
        {task.status === 'completed' ? '✓' : ''}
      </button>

      <div>
        <h3 className="entry-title">{task.title}</h3>
        {task.description && <p className="entry-desc">{task.description}</p>}
        <div className="entry-meta">
          <span className={`tag tag-priority-${task.priority}`}>{task.priority}</span>
          <span className="tag tag-status">{task.status.replace('-', ' ')}</span>
          {task.deadline && (
            <span className={`deadline ${overdue ? 'overdue' : ''}`}>
              {overdue ? 'overdue — ' : 'due '}
              {fmtDate(task.deadline)}
            </span>
          )}
        </div>
      </div>

      <div className="row-actions">
        <select value={task.status} onChange={(e) => onStatusChange(task, e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
        <button className="btn-danger" onClick={() => onDelete(task)} type="button">
          Delete
        </button>
      </div>
    </div>
  );
}
