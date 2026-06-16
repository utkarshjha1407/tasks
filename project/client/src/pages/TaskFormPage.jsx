import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios.js';

const empty = { title: '', description: '', status: 'todo', priority: 'medium' };

export default function TaskFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/tasks/${id}`)
      .then(r => {
        const { title, description, status, priority } = r.data.task;
        setForm({ title, description: description || '', status, priority });
      })
      .catch(() => setError('Failed to load task'));
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isEdit) await api.patch(`/tasks/${id}`, form);
      else await api.post('/tasks', form);
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-box">
      <h2>{isEdit ? 'Edit Task' : 'New Task'}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input required value={form.title}
          onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        <label>Description</label>
        <textarea rows={3} value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        <label>Status</label>
        <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <label>Priority</label>
        <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button type="button" className="btn-ghost" onClick={() => navigate('/tasks')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
