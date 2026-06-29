import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading, error: contextError, admin } = useAdmin();
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (admin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    // Attempt login
    const result = await login(email, password);

    if (!result.success) {
      setError(result.error || 'Login failed');
      setPassword('');
    }
  };

  const displayError = error || contextError;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-surface-container p-8 rounded-lg border border-outline-variant/20 shadow-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">CORE Admin</h1>
          <p className="text-on-surface-variant text-sm">Admin Panel Login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {displayError && (
            <div className="bg-error/10 border border-error/30 rounded-lg p-4">
              <p className="text-error text-sm font-medium">{displayError}</p>
            </div>
          )}

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-on-surface mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@coreteach.com"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-on-surface mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-8 pt-8 border-t border-outline-variant/20">
          <p className="text-on-surface-variant text-xs text-center mb-4">Demo Credentials:</p>
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/10 space-y-2 text-xs">
            <div>
              <p className="text-on-surface-variant">Email:</p>
              <p className="text-on-surface font-mono">admin@coreteach.com</p>
            </div>
            <div>
              <p className="text-on-surface-variant">Password:</p>
              <p className="text-on-surface font-mono">admin123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
