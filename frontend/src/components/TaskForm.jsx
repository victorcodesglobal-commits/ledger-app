import React, { useState } from 'react';

const empty = { title: '', description: '', deadline: '', priority: 'medium' };

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Give the task a title first.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onCreate(form);
      setForm(empty);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add the task. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <h2>New entry</h2>
      {error && <div className="error-banner">{error}</div>}
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          placeholder="What needs doing?"
          value={form.title}
          onChange={update('title')}
        />
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={2}
          placeholder="Add detail (optional)"
          value={form.description}
          onChange={update('description')}
        />
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="deadline">Deadline</label>
          <input id="deadline" type="date" value={form.deadline} onChange={update('deadline')} />
        </div>
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" value={form.priority} onChange={update('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add to ledger'}
        </button>
      </div>
    </form>
  );
}
