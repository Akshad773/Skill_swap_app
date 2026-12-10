import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const from = location?.state?.from || '/dashboard';

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Login failed');
    }
  };

  return (
    <div className="page-container login-page" style={{ maxWidth: 520, margin: '0 auto', paddingTop: 96 }}>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <h1 style={{ fontSize: 28, marginBottom: 6 }}>Sign in</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
          Use your email and password to continue.
        </p>

        <form onSubmit={onSubmit} className="glass-card" style={{ padding: 20, borderRadius: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <HiOutlineMail /> Email
                </span>
              </span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="form-input"
                required
                style={{ padding: '10px 14px' }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <HiOutlineLockClosed /> Password
                </span>
              </span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="form-input"
                required
                style={{ padding: '10px 14px' }}
              />
            </label>

            {error && (
              <div style={{ color: 'var(--error)', fontSize: 13, fontWeight: 600 }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ marginTop: 6, width: '100%' }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <div style={{ marginTop: 14, textAlign: 'center', color: 'var(--text-secondary)' }}>
          New here?{' '}
          <a href="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>
            Create an account
          </a>
        </div>
      </motion.div>

      <style>{`
        .login-page .form-input {
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 14px;
          outline: none;
        }
        .login-page .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(79,70,229,0.12);
        }
      `}</style>
    </div>
  );
}

