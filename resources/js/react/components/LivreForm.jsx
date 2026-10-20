import React from 'react';

export default function LivreForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = React.useState({
    titre: initial?.titre || '',
    auteur: initial?.auteur || '',
    genre: initial?.genre || '',
    prix: initial?.prix ? String(initial.prix).replace(/[^0-9.]/g, '') : '0',
    stock: initial?.stock ?? initial?.en_stock ?? 0,
    disponible: initial?.disponible ?? true,
  });

  React.useEffect(() => {
    if (!initial) return;
    setForm({
      titre: initial?.titre || '',
      auteur: initial?.auteur || '',
      genre: initial?.genre || '',
      prix: initial?.prix ? String(initial.prix).replace(/[^0-9.]/g, '') : '0',
      stock: initial?.stock ?? initial?.en_stock ?? 0,
      disponible: initial?.disponible ?? true,
    });
  }, [initial]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          titre: form.titre,
          auteur: form.auteur,
          genre: form.genre || null,
          prix: Number(form.prix),
          stock: Number(form.stock),
          disponible: !!form.disponible,
        });
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Titre</div>
          <input
            value={form.titre}
            onChange={(e) => setForm((f) => ({ ...f, titre: e.target.value }))}
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Auteur</div>
          <input
            value={form.auteur}
            onChange={(e) => setForm((f) => ({ ...f, auteur: e.target.value }))}
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Genre</div>
          <input
            value={form.genre}
            onChange={(e) => setForm((f) => ({ ...f, genre: e.target.value }))}
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Prix (FCFA)</div>
          <input
            value={form.prix}
            onChange={(e) => setForm((f) => ({ ...f, prix: e.target.value }))}
            type="number"
            min="0"
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Stock</div>
          <input
            value={form.stock}
            onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
            type="number"
            min="0"
            required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Disponible</div>
          <select
            value={String(form.disponible)}
            onChange={(e) => setForm((f) => ({ ...f, disponible: e.target.value === 'true' }))}
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}
          >
            <option value="true">Oui</option>
            <option value="false">Non</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <button
          type="submit"
          style={{
            padding: '10px 14px',
            borderRadius: 8,
            border: '1px solid #ddd',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

