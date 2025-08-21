import React, { createContext, useContext, useReducer, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const API_URL = 'http://localhost:5000/api';

// Types
export interface Task {
  _id: string;
  title: string;
  description: string;
  dueDate: string | null;
  status: 'pending' | 'completed';
  tags: string[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

type TaskAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Task[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'CLEAR_ERROR' };

interface TaskContextType extends TaskState {
  fetchTasks: (filters?: { status?: string; search?: string; tags?: string }) => Promise<void>;
  createTask: (task: Omit<Task, '_id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskStatus: (id: string) => Promise<void>;
  clearError: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Initial state
const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

// Reducer
function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, tasks: action.payload, error: null };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task._id === action.payload._id ? action.payload : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task._id !== action.payload),
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// Provider component
export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const { token } = useAuth();

  const fetchTasks = useCallback(async (filters?: { status?: string; search?: string; tags?: string }) => {
    if (!token) return;
    
    dispatch({ type: 'FETCH_START' });
    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.tags) params.append('tags', filters.tags);

      const response = await axios.get(`${API_URL}/tasks?${params}`);
      dispatch({ type: 'FETCH_SUCCESS', payload: response.data });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.response?.data?.message || 'Failed to fetch tasks',
      });
    }
  }, [token]);

  const createTask = async (taskData: Omit<Task, '_id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, taskData);
      dispatch({ type: 'ADD_TASK', payload: response.data });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.response?.data?.message || 'Failed to create task',
      });
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const response = await axios.put(`${API_URL}/tasks/${id}`, updates);
      dispatch({ type: 'UPDATE_TASK', payload: response.data });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.response?.data?.message || 'Failed to update task',
      });
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      dispatch({ type: 'DELETE_TASK', payload: id });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.response?.data?.message || 'Failed to delete task',
      });
    }
  };

  const toggleTaskStatus = async (id: string) => {
    try {
      const response = await axios.patch(`${API_URL}/tasks/${id}/toggle`);
      dispatch({ type: 'UPDATE_TASK', payload: response.data });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.response?.data?.message || 'Failed to toggle task status',
      });
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: TaskContextType = {
    ...state,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    clearError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// Hook to use task context
export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}