import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../auth/useAuth';
import { Button, Card, Field } from '../components/Ui';

export default function Login() {
  const nav = useNavigate();
  const auth = useAuth();

  const [form, setForm] = React.useState({ email: '', password: '' });
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/login', form);
      auth.login(res.data.token);
      nav('/livres');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Connexion impossible';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 style={{ marginBottom: 10 }}>Connexion</h2>
      <form onSubmit={submit}>
        <Field label="Email" error={null}>
          <input
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            type="email"
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </Field>
        <Field label="Mot de passe" error={null}>
          <input
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            type="password"
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </Field>

        {error ? <div style={{ color: '#dc2626', marginBottom: 10 }}>{error}</div> : null}

        <Button type="submit" disabled={loading}>
          {loading ? '...' : 'Se connecter'}
        </Button>

        <div style={{ marginTop: 12 }}>
          Pas de compte ? <Link to="/register">Créer un compte</Link>
        </div>
      </form>
    </Card>
  );
}

