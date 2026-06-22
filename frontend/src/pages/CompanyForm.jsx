import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const initialState = {
  name: '', contact: '', address: '', city: '', state: '',
};

export default function CompanyForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');
    try {
      await API.post('/companies/add', form);
      setMessage('Company added successfully!');
      setForm(initialState);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>A</div>
        <h1 style={styles.brand}>AllTrak Admin</h1>
        <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>← Back</button>
      </div>

      <div style={styles.body}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Add Company</h2>

          <form onSubmit={handleSubmit}>
            <div style={styles.grid2}>
              <div style={styles.field}>
                <label style={styles.label}>Company Name *</label>
                <input name="name" value={form.name} onChange={handleChange} style={styles.input} required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Contact Number</label>
                <input name="contact" value={form.contact} onChange={handleChange} style={styles.input} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>City</label>
                <input name="city" value={form.city} onChange={handleChange} style={styles.input} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>State</label>
                <input name="state" value={form.state} onChange={handleChange} style={styles.input} />
              </div>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Address</label>
              <textarea name="address" value={form.address} onChange={handleChange} style={{ ...styles.input, height: '80px', resize: 'vertical' }} />
            </div>

            {message && <p style={styles.success}>{message}</p>}
            {error && <p style={styles.error}>{error}</p>}

            <div style={{ textAlign: 'right', marginTop: '24px' }}>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? 'Saving...' : 'Add Company'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#f8fafc' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 32px', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  logo: { width: '36px', height: '36px', borderRadius: '8px', background: '#0ea5e9', color: '#fff', fontSize: '18px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: '18px', fontWeight: '600', color: '#1e293b', flex: 1 },
  backBtn: { padding: '7px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: '13px' },
  body: { maxWidth: '700px', margin: '40px auto', padding: '0 24px' },
  formCard: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' },
  formTitle: { fontSize: '20px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' },
  label: { fontSize: '13px', fontWeight: '500', color: '#475569' },
  input: { padding: '9px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none', background: '#fff' },
  success: { color: '#22c55e', fontSize: '14px', fontWeight: '500' },
  error: { color: '#ef4444', fontSize: '14px' },
  submitBtn: { padding: '10px 32px', borderRadius: '8px', border: 'none', background: '#0ea5e9', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
};