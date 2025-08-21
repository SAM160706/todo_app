import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import AppRouter from './components/AppRouter';

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          <AppRouter />
        </div>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;