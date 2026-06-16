import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState('');

  useEffect(() => {
    fetch('/api/dashboard', { credentials: 'include' })
      .then(r => r.json())
      .then(d => setData(d.message));
  }, []);

  const handleLogout = async () => { await logout(); navigate('/login'); };

  return (
    <main style={{ maxWidth: 480, margin: '80px auto', fontFamily: 'sans-serif' }}>
      <h1>Dashboard</h1>
      <p>Logged in as: <strong>{user?.email}</strong></p>
      <p>Protected API response: <em>{data}</em></p>
      <button onClick={handleLogout}>Log out</button>
    </main>
  );
}
