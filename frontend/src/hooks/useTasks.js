'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1 });

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/tasks', { params });
      setTasks(res.data.data.tasks);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProjectTasks = useCallback(async (projectId, params = {}) => {
    setLoading(true);
    try {
      const res = await api.get(`/projects/${projectId}/tasks`, { params });
      setTasks(res.data.data.tasks);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch project tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTaskById = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await api.get(`/tasks/${id}`);
      setTask(res.data.data.task);
      return res.data.data.task;
    } catch (err) {
      toast.error('Failed to fetch task details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/tasks', data);
      toast.success('Task created successfully');
      setTasks((prev) => [res.data.data.task, ...prev]);
      return res.data.data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id, data) => {
    setLoading(true);
    try {
      const res = await api.put(`/tasks/${id}`, data);
      toast.success('Task updated successfully');
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...res.data.data.task } : t))
      );
      if (task?.id === id) {
        setTask((prev) => ({ ...prev, ...res.data.data.task }));
      }
      return res.data.data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const completeTask = async (id) => {
    setLoading(true);
    try {
      const res = await api.patch(`/tasks/${id}/complete`);
      toast.success('Task marked as completed');
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...res.data.data.task } : t))
      );
      if (task?.id === id) {
        setTask((prev) => ({ ...prev, ...res.data.data.task }));
      }
      return res.data.data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to complete task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    setLoading(true);
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted successfully');
      setTasks((prev) => prev.filter((t) => t.id !== id));
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    task,
    loading,
    pagination,
    fetchTasks,
    fetchProjectTasks,
    fetchTaskById,
    createTask,
    updateTask,
    completeTask,
    deleteTask,
  };
}
