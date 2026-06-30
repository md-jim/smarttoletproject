import React, { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { api } from '../services/api';
import './Login.css';

const Login = ({ onClose, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const result = await api.login(email, password);
    
    if (result.token) {
      // Save token and user data
      localStorage.setItem('token', result.token);
      localStorage.setItem('user', JSON.stringify(result.user));
      
      alert(`✅ Login successful!\nWelcome ${result.user.name}`);
      onClose();
      window.location.reload(); // Refresh to update navbar
    } else {
      setError(result.error || 'Login failed. Please check your credentials.');
    }
    
    setLoading(false);
  };

  return (
    
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Welcome Back</h2>
          <p>Login to your SmarTOlet account</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button 
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <a href="#" className="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="modal-footer">
            <p>Don't have an account? <button onClick={onSwitchToSignup} className="switch-link">Sign Up</button></p>
          </div>

          <div className="social-login">
            <p>Or login with</p>
            <div className="social-icons">
              <button className="social-btn google">G</button>
              <button className="social-btn facebook">f</button>
              <button className="social-btn apple">A</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  // Inside your Login.js, wrap the form content in modal-body div

return (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}>×</button>
      
      <div className="modal-header">
        <h2>Welcome Back</h2>
        <p>Login to your SmarTOlet account</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="modal-body">  {/* Add this wrapper */}
        <form onSubmit={handleSubmit}>
          {/* all form fields here */}
        </form>
      </div>  {/* Close wrapper */}
    </div>
  </div>
);
};

export default Login;