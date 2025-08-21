import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTasks } from '../../context/TaskContext';
import Header from './Header';
import TaskFilters from './TaskFilters';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import TaskStats from './TaskStats';
import LoadingSpinner from '../common/LoadingSpinner';

const Dashboard: React.FC = () => {
  const { fetchTasks, loading, error } = useTasks();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
    tags: '',
  });

  useEffect(() => {
    const fetchFilters = {
      ...(filters.status !== 'all' && { status: filters.status }),
      ...(filters.search && { search: filters.search }),
      ...(filters.tags && { tags: filters.tags }),
    };
    
    fetchTasks(fetchFilters);
  }, [fetchTasks, filters]);

  if (loading && !showTaskForm) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header onCreateTask={() => setShowTaskForm(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Stats Section */}
          <TaskStats />

          {/* Filters Section */}
          <div className="mb-8">
            <TaskFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6"
            >
              <p className="text-red-700">{error}</p>
            </motion.div>
          )}

          {/* Task List */}
          <TaskList />
        </motion.div>
      </main>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          isOpen={showTaskForm}
          onClose={() => setShowTaskForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;