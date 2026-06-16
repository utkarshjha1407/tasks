import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';

const STATUS_COLORS = { todo: '#e0e7ff', 'in-progress': '#fef9c3', done: '#dcfce7' };
const STATUS_TEXT   = { todo: '#3730a3', 'in-progress': '#92400e', done: '#166534' };
const PRIORITY_COLORS = { low: '#f3f4f6', medium: '#fef3c7', high: '#fee2e2' };
const PRIORITY_TEXT   = { low: '#374151', medium: '#92400e', high: '#dc2626' };

export default function TasksPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [deleting, setDeleting] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api.get('/tasks', { params: filters });
      setTasks(r.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"?`)) return;
    setDeleting(id);
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(t => t.filter(x => x._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="subtitle">{tasks.length} tasks</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/tasks/new')}>+ New Task</button>
      </div>

      {/* Filters */}
      <div className="filters">
        <input placeholder="Search..." value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))} />
        <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
          <option value="">All Status</option>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select value={filters.priority} onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}>
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading...</p>}

      {!loading && tasks.length === 0 && (
        <div className="empty">
          <div style={{ fontSize: '3rem' }}>📭</div>
          <p>No tasks yet. Create one!</p>
        </div>
      )}

      <div className="card-grid">
        {tasks.map(task => (
          <div key={task._id} className="card" style={{ opacity: deleting === task._id ? 0.5 : 1 }}>
            <div className="card-top">
              <span className="badge" style={{ background: STATUS_COLORS[task.status], color: STATUS_TEXT[task.status] }}>
                {task.status}
              </span>
              <span className="badge" style={{ background: PRIORITY_COLORS[task.priority], color: PRIORITY_TEXT[task.priority] }}>
                {task.priority}
              </span>
            </div>
            <h3 className="card-title">{task.title}</h3>
            {task.description && <p className="card-desc">{task.description}</p>}
            <div className="card-actions">
              <button className="btn-ghost" onClick={() => navigate(`/tasks/${task._id}/edit`)}>Edit</button>
              <button className="btn-danger" disabled={deleting === task._id}
                onClick={() => handleDelete(task._id, task.title)}>
                {deleting === task._id ? '...' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
