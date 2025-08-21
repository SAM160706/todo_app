import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { useTasks, Task } from '../../context/TaskContext';
import { Calendar, Tag, Edit2, Trash2, CheckCircle, Circle } from 'lucide-react';
import TaskForm from './TaskForm';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { toggleTaskStatus, deleteTask } = useTasks();
  const [showEditForm, setShowEditForm] = useState(false);

  const handleToggleStatus = () => {
    toggleTaskStatus(task._id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task._id);
    }
  };

  const formatDueDate = (dueDate: string | null) => {
    if (!dueDate) return null;
    
    const date = new Date(dueDate);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d, yyyy');
  };

  const getDueDateColor = (dueDate: string | null) => {
    if (!dueDate) return 'text-gray-500';
    
    const date = new Date(dueDate);
    if (isPast(date) && !isToday(date)) return 'text-red-500';
    if (isToday(date)) return 'text-yellow-600';
    if (isTomorrow(date)) return 'text-blue-600';
    return 'text-gray-600';
  };

  return (
    <>
      <motion.div
        className={`bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 ${
          task.status === 'completed' ? 'opacity-75' : ''
        }`}
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex items-start gap-4">
          {/* Status Toggle */}
          <motion.button
            onClick={handleToggleStatus}
            className={`mt-1 p-1 rounded-full transition-colors ${
              task.status === 'completed'
                ? 'text-green-500 hover:text-green-600'
                : 'text-gray-400 hover:text-blue-500'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {task.status === 'completed' ? (
              <CheckCircle size={24} className="fill-current" />
            ) : (
              <Circle size={24} />
            )}
          </motion.button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3
                  className={`text-lg font-semibold mb-2 ${
                    task.status === 'completed'
                      ? 'text-gray-500 line-through'
                      : 'text-gray-900'
                  }`}
                >
                  {task.title}
                </h3>
                
                {task.description && (
                  <p
                    className={`text-sm mb-3 ${
                      task.status === 'completed' ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {task.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {/* Due Date */}
                  {task.dueDate && (
                    <div className={`flex items-center gap-1 ${getDueDateColor(task.dueDate)}`}>
                      <Calendar size={16} />
                      <span className="font-medium">{formatDueDate(task.dueDate)}</span>
                    </div>
                  )}

                  {/* Tags */}
                  {task.tags.length > 0 && (
                    <div className="flex items-center gap-2">
                      <Tag size={16} className="text-gray-400" />
                      <div className="flex gap-1">
                        {task.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => setShowEditForm(true)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Edit task"
                >
                  <Edit2 size={16} />
                </motion.button>
                
                <motion.button
                  onClick={handleDelete}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Delete task"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit Task Modal */}
      {showEditForm && (
        <TaskForm
          isOpen={showEditForm}
          onClose={() => setShowEditForm(false)}
          task={task}
        />
      )}
    </>
  );
};

export default TaskCard;