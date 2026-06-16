import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getPosts } from '../api/posts'
import { store } from '../store/postsStore'

export default function PostList() {
  const [posts, setPosts]       = useState([])
  const [loading, setLoading]   = useState(!store.isSeeded())
  const [error, setError]       = useState(null)
  const [deleting, setDeleting] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (store.isSeeded()) { setPosts(store.getAll()); return }
    getPosts()
      .then(r => { store.seed(r.data); setPosts(store.getAll()) })
      .catch(() => setError('Failed to load posts.'))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"?`)) return
    setDeleting(id)
    await new Promise(r => setTimeout(r, 300))
    store.delete(id)
    setPosts(store.getAll())
    setDeleting(null)
  }

  if (loading) return <p style={{ padding: '2rem', color: '#9ca3af' }}>Loading...</p>
  if (error)   return <p style={{ color: '#dc2626' }}>⚠️ {error}</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Posts</h1>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{posts.length} posts total</p>
        </div>
        <Link to="/posts/new"><Btn variant="primary">+ New Post</Btn></Link>
      </div>

      {posts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#9ca3af' }}>
          <div style={{ fontSize: '3rem' }}>📭</div><p>No posts yet.</p>
        </div>
      )}

      <div style={{ display: 'grid', gap: '0.875rem' }}>
        {posts.map(post => (
          <div key={post.id} style={{
            background: '#fff', borderRadius: 12, padding: '1.25rem',
            boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb',
            opacity: deleting === post.id ? 0.5 : 1,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#4f46e5', background: '#eef2ff', padding: '0.15rem 0.5rem', borderRadius: 4, marginBottom: '0.5rem', display: 'inline-block' }}>
                  #{post.id}
                </span>
                <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.4rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {post.title}
                </h2>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {post.body}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                <Btn variant="ghost"   onClick={() => navigate(`/posts/${post.id}`)}>View</Btn>
                <Btn variant="warning" onClick={() => navigate(`/posts/${post.id}/edit`)}>Edit</Btn>
                <Btn variant="danger"  disabled={deleting === post.id} onClick={() => handleDelete(post.id, post.title)}>
                  {deleting === post.id ? '...' : 'Delete'}
                </Btn>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Btn({ variant = 'ghost', children, onClick, disabled, type = 'button' }) {
  const styles = {
    primary: { background: '#4f46e5', color: '#fff', border: 'none' },
    ghost:   { background: '#f3f4f6', color: '#374151', border: 'none' },
    warning: { background: '#fef9c3', color: '#92400e', border: 'none' },
    danger:  { background: '#fee2e2', color: '#dc2626', border: 'none' },
    outline: { background: 'transparent', color: '#4f46e5', border: '1.5px solid #4f46e5' },
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      ...styles[variant], padding: '0.35rem 0.85rem', borderRadius: 7,
      fontSize: '0.825rem', fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1, whiteSpace: 'nowrap',
    }}>{children}</button>
  )
}
