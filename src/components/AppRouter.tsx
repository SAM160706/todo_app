import React from 'react';
import { useAuth } from '../context/AuthContext';
import AuthPage from './Auth/AuthPage';
import Dashboard from './Dashboard/Dashboard';
import LoadingSpinner from './common/LoadingSpinner';

const AppRouter: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return user ? <Dashboard /> : <AuthPage />;
};

export default AppRouter;