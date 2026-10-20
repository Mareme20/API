import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Livres from './pages/Livres';
import { useAuth } from './auth/useAuth';

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { hydrate } = useAuth();
  React.useEffect(() => {
    hydrate();
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/livres"
        element={
          <ProtectedRoute>
            <Livres />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/livres" replace />} />
      <Route path="*" element={<Navigate to="/livres" replace />} />
    </Routes>
  );
}

