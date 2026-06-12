import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Home from './pages/Home';
import Room from './pages/Room';
import NotFound from './pages/NotFound';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem('userEmail')
  );

  useEffect(() => {
    // Re-check auth whenever storage changes (e.g. after login/logout)
    const handleStorage = () => {
      setIsAuthenticated(!!localStorage.getItem('userEmail'));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <Routes>
      <Route path="/signin" element={<SignIn setAuth={setIsAuthenticated} />} />
      <Route
        path="/"
        element={isAuthenticated ? <Home setAuth={setIsAuthenticated} /> : <Navigate to="/signin" replace />}
      />
      <Route path="/room/:roomID" element={<Room />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
