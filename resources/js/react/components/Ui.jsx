import React from 'react';

export function Button({ children, ...props }) {
  return (
    <button
      {...props}
      style={{
        padding: '10px 14px',
        borderRadius: 8,
        border: '1px solid #ddd',
        background: '#111827',
        color: '#fff',
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}

export function Card({ children }) {
  return (
    <div
      style={{
        maxWidth: 980,
        margin: '24px auto',
        padding: 16,
        borderRadius: 12,
        border: '1px solid #e5e7eb',
        background: '#fff',
      }}
    >
      {children}
    </div>
  );
}

export function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {children}
      {error ? (
        <div style={{ color: '#dc2626', marginTop: 6, fontSize: 13 }}>{error}</div>
      ) : null}
    </div>
  );
}

