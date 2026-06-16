import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { store } from '../store/postsStore'
import { getPost } from '../api/posts'
import { Btn } from './PostList'

export default function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    const local = store.get(id)
    if (local) { setPost(local); setLoading(false); return }
    getPost(id)
      .then(r => { store.seed([r.data]); setPost(r.data) })
      .catch(() => setError('Post not found.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = () => {
    if (!confirm(`Delete "${post.title}"?`)) return
    store.delete(id)
    navigate('/')
  }

  if (loading) return <p style={{ color: '#9ca3af' }}>Loading...</p>
  if (error)   return <p style={{ color: '#dc2626' }}>⚠️ {error}</p>

  return (
    <div>
      <div style={{ marginBottom: '1rem', fontSize: '0.875rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <span style={{ cursor: 'pointer', color: '#4f46e5' }} onClick={() => navigate('/')}>Posts</span>
        <span>›</span><span>#{post.id}</span>
      </div>
      <div style={{ background: '#fff', borderRadius: 12, padding: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#4f46e5', background: '#eef2ff', padding: '0.2rem 0.6rem', borderRadius: 5 }}>
            Post #{post.id}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Btn variant="warning" onClick={() => navigate(`/posts/${post.id}/edit`)}>✏️ Edit</Btn>
            <Btn variant="danger"  onClick={handleDelete}>🗑 Delete</Btn>
          </div>
        </div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3, marginBottom: '1rem', textTransform: 'capitalize' }}>{post.title}</h1>
        <p style={{ color: '#4b5563', lineHeight: 1.8 }}>{post.body}</p>
        <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #f3f4f6' }}>
          <Btn variant="ghost" onClick={() => navigate('/')}>← Back to Posts</Btn>
        </div>
      </div>
    </div>
  )
}
