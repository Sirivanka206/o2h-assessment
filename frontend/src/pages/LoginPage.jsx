import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/authService.js';
import { saveAuthToken } from '../services/authService.js';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    try {
      setLoading(true);
      const response = await loginUser({ email, password });
      saveAuthToken(response.data.token);
      onLogin();
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="page-header">
        <div>
          <h1>🔐 Login</h1>
          <p>Sign in to manage your project tasks.</p>
        </div>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        {error && <div className="status-message error" style={{background: '#fee2e2', border: '2px solid #ef4444', color: '#991b1b', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontWeight: 500}}>❌ {error}</div>}
        
        <div className="form-group">
          <label>📧 Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>🔑 Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? '⏳ Logging in...' : '🚀 Login'}
        </button>
      </form>

      <p style={{textAlign: 'center', marginTop: '20px', color: '#6b7280'}}>
        Don't have an account? <Link to="/register" style={{color: '#667eea', fontWeight: 600, textDecoration: 'none'}}>Create one now →</Link>
      </p>
    </section>
  );
}

export default LoginPage;
