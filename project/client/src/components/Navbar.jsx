import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLink = (to, label) => (
    <Link to={to} style={{
      color: pathname === to ? '#fff' : 'rgba(255,255,255,0.7)',
      fontWeight: pathname === to ? 600 : 400,
      fontSize: '0.9rem',
      padding: '0.4rem 0.75rem',
      borderRadius: 6,
      background: pathname === to ? 'rgba(255,255,255,0.15)' : 'transparent',
      textDecoration: 'none',
    }}>{label}</Link>
  );

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      padding: '0 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      height: 60,
      boxShadow: '0 2px 12px rgba(79,70,229,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', textDecoration: 'none' }}>
        🗂 ProjectApp
      </Link>
      {user && (
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {navLink('/tasks', 'Tasks')}
        </div>
      )}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {user ? (
          <>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{user.email}</span>
            <button onClick={handleLogout} style={{
              background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 6, padding: '0.35rem 0.85rem', cursor: 'pointer', fontSize: '0.85rem',
            }}>Logout</button>
          </>
        ) : (
          <>
            {navLink('/login', 'Login')}
            {navLink('/signup', 'Sign Up')}
          </>
        )}
      </div>
    </nav>
  );
}
