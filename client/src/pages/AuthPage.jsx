import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = ({ type }) => {
  const isRegister = type === 'register';
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Clear form errors when type switches
  useEffect(() => {
    setFormError('');
    setName('');
    setEmail('');
    setPassword('');
  }, [type]);

  const validateForm = () => {
    if (isRegister && !name.trim()) {
      setFormError('Name is required');
      return false;
    }
    if (!email.trim()) {
      setFormError('Email is required');
      return false;
    }
    if (!password) {
      setFormError('Password is required');
      return false;
    }
    if (isRegister) {
      if (password.length < 8) {
        setFormError('Password must be at least 8 characters');
        return false;
      }
      if (!/\d/.test(password)) {
        setFormError('Password must contain at least one number');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      if (isRegister) {
        await register({ name: name.trim(), email: email.trim(), password });
        // Clear any existing token and force a full page redirect to login
        // to ensure AuthContext state is fully reset
        localStorage.removeItem('token');
        window.location.href = '/login';
        return;
      } else {
        await login({ email: email.trim(), password });
      }
      navigate('/dashboard');
    } catch (err) {
      const responseData = err.response?.data;
      if (responseData?.errors && Array.isArray(responseData.errors)) {
        // Validation error format: [{ field: 'password', message: '...' }]
        const errorMsg = responseData.errors.map(item => item.message).join(' | ');
        setFormError(errorMsg);
      } else {
        setFormError(responseData?.message || err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="app-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
            TaskFlow
          </div>
          <h2 className="auth-title">
            {isRegister ? 'Create an account' : 'Welcome back'}
          </h2>
          <p className="auth-subtitle">
            {isRegister 
              ? 'Organize your tasks beautifully and efficiently.' 
              : 'Sign in to access your task dashboard.'}
          </p>
        </div>

        {formError && (
          <div className="alert alert-danger" role="alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label className="form-label" htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting 
              ? (isRegister ? 'Creating Account...' : 'Signing In...') 
              : (isRegister ? 'Register' : 'Login')}
          </button>
        </form>

        <div className="auth-footer">
          {isRegister ? (
            <>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">Login</Link>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
