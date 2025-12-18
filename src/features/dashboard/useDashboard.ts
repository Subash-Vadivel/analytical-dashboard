import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAppDispatch } from '../../app/hooks';
import {
  setDashboards,
  addDashboard,
  updateDashboard as updateDashboardAction,
  deleteDashboard as deleteDashboardAction,
  setCurrentDashboard,
} from './dashboardSlice';
import api from '../../services/api';
import type { Dashboard, CreateDashboardInput } from '../../types';

export const useDashboards = () => {
  const dispatch = useAppDispatch();

  return useQuery({
    queryKey: ['dashboards'],
    queryFn: async (): Promise<Dashboard[]> => {
      const response = await api.get<Dashboard[]>('/dashboards');
      return response.data;
    },
    select: (data) => {
      dispatch(setDashboards(data));
      return data;
    },
  });
};

export const useDashboard = (id: string) => {
  const dispatch = useAppDispatch();

  return useQuery({
    queryKey: ['dashboard', id],
    queryFn: async (): Promise<Dashboard> => {
      const response = await api.get<Dashboard>(`/dashboards/${id}`);
      return response.data;
    },
    enabled: !!id,
    select: (data) => {
      dispatch(setCurrentDashboard(data));
      return data;
    },
  });
};

export const useCreateDashboard = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateDashboardInput): Promise<Dashboard> => {
      const response = await api.post<Dashboard>('/dashboards', input);
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(addDashboard(data));
      queryClient.invalidateQueries({ queryKey: ['dashboards'] });
    },
  });
};

export const useUpdateDashboard = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dashboard: Dashboard): Promise<Dashboard> => {
      const response = await api.put<Dashboard>(`/dashboards/${dashboard.id}`, dashboard);
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(updateDashboardAction(data));
      queryClient.invalidateQueries({ queryKey: ['dashboards'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', data.id] });
    },
  });
};

export const useDeleteDashboard = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await api.delete(`/dashboards/${id}`);
    },
    onSuccess: (_, id) => {
      dispatch(deleteDashboardAction(id));
      queryClient.invalidateQueries({ queryKey: ['dashboards'] });
    },
  });
};

