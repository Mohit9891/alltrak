import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Register() {
  const [form, setForm] = useState({ full_name: '', username: '', password: '', confirm_password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await API.post('/auth/register', {
        full_name: form.full_name,
        username: form.username,
        password: form.password,
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logoSection}>
          <div style={styles.logo}>A</div>
          <h2 style={styles.title}>Create Admin Account</h2>
          <p style={styles.subtitle}>— Register for AllTrak Admin —</p>
        </div>

        <form onSubmit={handleRegister} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Confirm Password</label>
            <input
              style={styles.input}
              type="password"
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              placeholder="Confirm password"
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>

          <p style={styles.loginText}>
            Already have an account?{' '}
            <span style={styles.loginLink} onClick={() => navigate('/')}>
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #e0f2fe, #f0f9ff)',
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  },
  logoSection: { textAlign: 'center', marginBottom: '28px' },
  logo: {
    width: '48px', height: '48px', borderRadius: '12px',
    background: '#0ea5e9', color: '#fff', fontSize: '24px',
    fontWeight: 'bold', display: 'flex', alignItems: 'center',
    justifyContent: 'center', margin: '0 auto 12px',
  },
  title: { fontSize: '18px', fontWeight: '600', color: '#1e293b', margin: '0 0 4px' },
  subtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '500', color: '#475569' },
  input: {
    padding: '10px 14px', borderRadius: '8px',
    border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none',
  },
  error: { color: '#ef4444', fontSize: '13px', margin: 0 },
  button: {
    padding: '12px', borderRadius: '8px', border: 'none',
    background: '#0ea5e9', color: '#fff', fontSize: '15px',
    fontWeight: '600', cursor: 'pointer', marginTop: '4px',
  },
  loginText: { textAlign: 'center', fontSize: '13px', color: '#64748b', margin: 0 },
  loginLink: { color: '#0ea5e9', cursor: 'pointer', fontWeight: '500' },
};