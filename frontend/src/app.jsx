import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import AddTaskPage from './pages/AddTaskPage.jsx';
import { isAuthenticated, clearAuthToken } from './services/authService.js';
import './styles.css';

function App() {
  const [authenticated, setAuthenticated] = useState(isAuthenticated());
  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogin = () => {
    setAuthenticated(true);
  };

  const handleLogout = () => {
    clearAuthToken();
    setAuthenticated(false);
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.style.filter = darkMode ? 'none' : 'brightness(0.9)';
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      {!isAuthPage && (
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 40px',
          height: '70px'
        }}>
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <Link to="/" style={{textDecoration: 'none'}}>
              <h2 style={{
                margin: 0,
                color: 'transparent',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>🚀 PM Portal</h2>
            </Link>
            {authenticated && (
              <>
                <Link to="/" style={{
                  textDecoration: 'none',
                  color: location.pathname === '/' ? '#667eea' : '#6b7280',
                  fontWeight: 600,
                  transition: '.3s'
                }}>📊 Dashboard</Link>
                <Link to="/add" style={{
                  textDecoration: 'none',
                  color: location.pathname === '/add' ? '#667eea' : '#6b7280',
                  fontWeight: 600,
                  transition: '.3s'
                }}>➕ Add Task</Link>
              </>
            )}
          </div>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <button 
              onClick={toggleDarkMode}
              className="dark-mode-btn"
              title="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            {authenticated && (
              <button 
                onClick={handleLogout}
                className="dark-mode-btn"
                style={{
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)'
                }}
              >
                🚪 Logout
              </button>
            )}
          </div>
        </nav>
      )}

      <main className="app-main" style={isAuthPage ? {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '20px'
      } : {}}>
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route 
            path="/" 
            element={authenticated ? <DashboardPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/add" 
            element={authenticated ? <AddTaskPage /> : <Navigate to="/login" />} 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;