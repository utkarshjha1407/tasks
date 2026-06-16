import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav style={{
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      padding: '0 1.5rem', display: 'flex', alignItems: 'center',
      gap: '2rem', height: 60, boxShadow: '0 2px 12px rgba(79,70,229,0.3)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', textDecoration: 'none' }}>
        📝 PostsApp
      </Link>
      <div style={{ display: 'flex', gap: '0.25rem', marginLeft: 'auto' }}>
        <NavLink to="/" active={pathname === '/'}>All Posts</NavLink>
        <Link to="/posts/new">
          <button style={{
            background: '#fff', color: '#4f46e5', border: 'none', borderRadius: 8,
            padding: '0.4rem 1rem', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
          }}>+ New Post</button>
        </Link>
      </div>
    </nav>
  )
}

function NavLink({ to, active, children }) {
  return (
    <Link to={to} style={{
      color: active ? '#fff' : 'rgba(255,255,255,0.7)', fontWeight: active ? 600 : 400,
      fontSize: '0.9rem', padding: '0.4rem 0.75rem', borderRadius: 6,
      background: active ? 'rgba(255,255,255,0.15)' : 'transparent', textDecoration: 'none',
    }}>{children}</Link>
  )
}
