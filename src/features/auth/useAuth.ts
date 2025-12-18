import { useMutation, useQuery } from '@tanstack/react-query';
import { useAppDispatch } from '../../app/hooks';
import { loginSuccess, logout, setUser, setLoading } from './authSlice';
import api from '../../services/api';
import type { LoginCredentials, LoginResponse, User } from '../../types';

export interface RegisterCredentials {
  email: string;
  name: string;
  password: string;
}

export const useLogin = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      dispatch(setLoading(true));
      const response = await api.post<LoginResponse>('/auth/login', {
        email: credentials.email,
        password: credentials.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(loginSuccess({ user: data.user, token: data.token }));
    },
    onError: () => {
      dispatch(setLoading(false));
    },
  });
};

export const useRegister = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (credentials: RegisterCredentials): Promise<LoginResponse> => {
      dispatch(setLoading(true));
      const response = await api.post<LoginResponse>('/auth/register', {
        email: credentials.email,
        name: credentials.name,
        password: credentials.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(loginSuccess({ user: data.user, token: data.token }));
    },
    onError: () => {
      dispatch(setLoading(false));
    },
  });
};

export const useLogout = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout');
    },
    onSuccess: () => {
      dispatch(logout());
    },
    onSettled: () => {
      dispatch(logout());
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async (): Promise<User> => {
      const response = await api.get<User>('/auth/me');
      return response.data;
    },
    enabled: !!localStorage.getItem('token'),
    retry: false,
    staleTime: Infinity,
  });
};

export const useUpdateProfile = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (data: Partial<User>): Promise<User> => {
      const response = await api.patch<User>('/auth/profile', data);
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(setUser(data));
    },
  });
};

