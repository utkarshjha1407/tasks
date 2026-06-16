import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { store } from '../store/postsStore'
import { getPost } from '../api/posts'
import { Btn } from './PostList'

export default function PostForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm]       = useState({ title: '', body: '' })
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!isEdit) return
    const local = store.get(id)
    if (local) { setForm({ title: local.title, body: local.body }); setLoading(false); return }
    getPost(id)
      .then(r => setForm({ title: r.data.title, body: r.data.body }))
      .catch(() => setError('Failed to load post.'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const handleChange = e => { setError(null); setForm(p => ({ ...p, [e.target.name]: e.target.value })) }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Title is required.'); return }
    if (!form.body.trim())  { setError('Body is required.'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 300))
    if (isEdit) { store.update(id, form); navigate(`/posts/${id}`) }
    else        { const post = store.create(form); navigate(`/posts/${post.id}`) }
  }

  if (loading) return <p style={{ color: '#9ca3af' }}>Loading...</p>

  return (
    <div>
      <div style={{ marginBottom: '1rem', fontSize: '0.875rem', color: '#6b7280', display: 'flex', gap: '0.4rem' }}>
        <span style={{ cursor: 'pointer', color: '#4f46e5' }} onClick={() => navigate('/')}>Posts</span>
        <span>›</span><span>{isEdit ? `Edit #${id}` : 'New Post'}</span>
      </div>
      <div style={{ background: '#fff', borderRadius: 12, padding: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.75rem' }}>
          {isEdit ? '✏️ Edit Post' : '📝 New Post'}
        </h2>
        {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '0.75rem 1rem', color: '#dc2626', fontSize: '0.875rem', marginBottom: '1.25rem' }}>⚠️ {error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.4rem' }}>Title *</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Enter post title..."
              style={{ width: '100%', padding: '0.6rem 0.875rem', borderRadius: 8, border: '1.5px solid #d1d5db', fontSize: '0.95rem', fontFamily: 'inherit' }} autoFocus />
          </div>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.4rem' }}>Body *</label>
            <textarea name="body" value={form.body} onChange={handleChange} placeholder="Write your post content..." rows={6}
              style={{ width: '100%', padding: '0.6rem 0.875rem', borderRadius: 8, border: '1.5px solid #d1d5db', fontSize: '0.95rem', fontFamily: 'inherit', resize: 'vertical', minHeight: 140 }} />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Btn type="submit" variant="primary" disabled={saving}>{saving ? '⏳ Saving...' : isEdit ? '✅ Update' : '🚀 Create'}</Btn>
            <Btn variant="ghost" onClick={() => navigate(-1)} disabled={saving}>Cancel</Btn>
          </div>
        </form>
      </div>
    </div>
  )
}
