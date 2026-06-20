import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, saveAuthToken } from '../services/authService.js';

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
          <h1>Login</h1>
          <p>Sign in to manage your project tasks.</p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        {error && <div className="status-message error">{error}</div>}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
