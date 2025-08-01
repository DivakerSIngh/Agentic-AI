import React, { useState } from 'react';
import './Login.css';
import apiService from '../../services/apiService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiService.post('/login', { email, password });
      if (response.token) {
        localStorage.setItem('token', response.token);
        // Redirect to dashboard or another page
      }
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page-container">
      {/* Left Section */}
      <div className="login-left">
        <h1>Welcome Back!</h1>
        <p>Enter your credentials to access your dashboard.</p>
        <img src="/assets/login-illustration.svg" alt="Login" />
      </div>

      {/* Right Section */}
      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>
          {error && <p className="error-message">{error}</p>}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;