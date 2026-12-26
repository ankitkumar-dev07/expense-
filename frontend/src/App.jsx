import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, clearUser } from './store/store';
import api from './services/api';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import { Budgets, Goals, Recurring } from './pages/FinancePages';
import Assistant from './pages/Assistant';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
function Bootstrap() {
  const dispatch = useDispatch();
  useEffect(() => {
    api
      .get('/auth/me')
      .then((r) => dispatch(setUser(r.data.user)))
      .catch(() => dispatch(clearUser()));
  }, [dispatch]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <Bootstrap />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="budgets" element={<Budgets />} />
            <Route path="goals" element={<Goals />} />
            <Route path="recurring" element={<Recurring />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
        <Route path="*" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}
