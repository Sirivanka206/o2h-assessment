import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/authService.js';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      await registerUser({ email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="page-header">
        <div>
          <h1>📝 Register</h1>
          <p>Create an account to manage tasks.</p>
        </div>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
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

        <div className="form-group">
          <label>✓ Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? '⏳ Registering...' : '🚀 Register'}
        </button>
      </form>

      <p style={{textAlign: 'center', marginTop: '20px', color: '#6b7280'}}>
        Already have an account? <Link to="/login" style={{color: '#667eea', fontWeight: 600, textDecoration: 'none'}}>Login here →</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
