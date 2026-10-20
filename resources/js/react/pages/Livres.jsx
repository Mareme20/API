import React from 'react';
import { api } from '../api/client';
import { useAuth } from '../auth/useAuth';
import { Card, Button } from '../components/Ui';
import LivreForm from '../components/LivreForm';

export default function Livres() {
  const auth = useAuth();

  const [livres, setLivres] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const [editing, setEditing] = React.useState(null);
  const [formLoading, setFormLoading] = React.useState(false);

  async function fetchLivres() {
    setError('');
    setLoading(true);
    try {
      const res = await api.get('/livres');
      setLivres(res.data.data ?? res.data);
    } catch (e) {
      setError('Impossible de charger les livres');
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    fetchLivres();
  }, []);

  async function handleCreate(payload) {
    setFormLoading(true);
    try {
      await api.post('/livres', payload);
      setEditing(null);
      await fetchLivres();
    } catch (e) {
      setError(e?.response?.data?.message || 'Création impossible');
    } finally {
      setFormLoading(false);
    }
  }

  async function handleUpdate(payload) {
    if (!editing?.id) return;
    setFormLoading(true);
    try {
      await api.put(`/livres/${editing.id}`, payload);
      setEditing(null);
      await fetchLivres();
    } catch (e) {
      setError(e?.response?.data?.message || 'Mise à jour impossible');
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce livre ?')) return;
    setError('');
    setLoading(true);
    try {
      await api.delete(`/livres/${id}`);
      await fetchLivres();
    } catch (e) {
      setError('Suppression impossible');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await api.post('/logout');
    } catch (_) {
      // ignore
    } finally {
      auth.logout();
      window.location.href = '/login';
    }
  }

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Gestion des livres</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button type="button" onClick={handleLogout} style={{ background: '#ef4444' }}>
            Déconnexion
          </Button>
        </div>
      </div>

      {error ? <div style={{ color: '#dc2626', marginTop: 10 }}>{error}</div> : null}

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 16, marginTop: 16 }}>
        <div>
          <h3 style={{ marginTop: 0 }}>Liste</h3>
          {loading ? <div>Chargement...</div> : null}

          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10 }}>
            <thead>
              <tr>
                {['Titre', 'Auteur', 'Genre', 'Stock', 'Prix', 'Créé', 'Actions'].map((h) => (
                  <th key={h} style={{ borderBottom: '1px solid #e5e7eb', textAlign: 'left', padding: 8 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {livres?.map((l) => (
                <tr key={l.id}>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.titre}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.auteur}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.genre}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.stock ?? '-'}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.prix}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>{l.cree_le}</td>
                  <td style={{ borderBottom: '1px solid #f3f4f6', padding: 8 }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => setEditing(l)}
                        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer' }}
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(l.id)}
                        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer', background: '#ef4444', color: '#fff' }}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!livres || livres.length === 0) && !loading ? (
                <tr>
                  <td colSpan={7} style={{ padding: 10 }}>
                    Aucun livre.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div>
          <h3 style={{ marginTop: 0 }}>{editing ? 'Modifier un livre' : 'Ajouter un livre'}</h3>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12, background: '#fafafa' }}>
            <LivreForm
              initial={editing}
              submitLabel={editing ? 'Mettre à jour' : 'Créer'}
              onSubmit={(payload) => (editing ? handleUpdate(payload) : handleCreate(payload))}
            />
            {formLoading ? <div style={{ marginTop: 10 }}>Traitement...</div> : null}

            {editing ? (
              <button
                type="button"
                onClick={() => setEditing(null)}
                style={{ marginTop: 10, padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer', width: '100%' }}
              >
                Annuler
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  );
}
