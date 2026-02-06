
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/Login';
import ConfigPage from './pages/Config';
import DataManagePage from './pages/DataManage';
import ForecastPage from './pages/Forecast';
import OptimizePage from './pages/Optimize';
import RiskPage from './pages/Risk';
import DecisionPage from './pages/Decision';
import Layout from './components/Layout';
import { User, Role } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    sessionStorage.clear();
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to={user.role === Role.ADMIN ? "/config" : "/data-manage"} />} />
        
        {user ? (
          <Route element={<Layout user={user} onLogout={handleLogout} />}>
            <Route path="/config" element={<ConfigPage />} />
            <Route path="/data-manage" element={<DataManagePage />} />
            <Route path="/forecast" element={<ForecastPage />} />
            <Route path="/optimize" element={<OptimizePage />} />
            <Route path="/risk" element={<RiskPage />} />
            <Route path="/decision" element={<DecisionPage />} />
            <Route path="/" element={<Navigate to={user.role === Role.ADMIN ? "/config" : "/data-manage"} />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </HashRouter>
  );
};

export default App;
