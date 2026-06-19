'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1 });

  const fetchProjects = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/projects', { params });
      setProjects(res.data.data.projects);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProjectById = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await api.get(`/projects/${id}`);
      setProject(res.data.data.project);
      return res.data.data.project;
    } catch (err) {
      toast.error('Failed to fetch project details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProject = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/projects', data);
      toast.success('Project created successfully');
      setProjects((prev) => [res.data.data.project, ...prev]);
      return res.data.data.project;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (id, data) => {
    setLoading(true);
    try {
      const res = await api.put(`/projects/${id}`, data);
      toast.success('Project updated successfully');
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...res.data.data.project } : p))
      );
      if (project?.id === id) {
        setProject((prev) => ({ ...prev, ...res.data.data.project }));
      }
      return res.data.data.project;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    setLoading(true);
    try {
      await api.delete(`/projects/${id}`);
      toast.success('Project deleted successfully');
      setProjects((prev) => prev.filter((p) => p.id !== id));
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete project');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    projects,
    project,
    loading,
    pagination,
    fetchProjects,
    fetchProjectById,
    createProject,
    updateProject,
    deleteProject,
  };
}
