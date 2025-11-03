import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '@/api/axiosInstance';
import { setTokens } from '@/utils/auth';

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
  };
}

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const response = await axiosInstance.post('/login', credentials);
      return response.data;
    },
    onSuccess: (data) => {
      // Store tokens
      setTokens(data.access_token, data.refresh_token);
      
      // Invalidate user query to refetch
      queryClient.invalidateQueries({ queryKey: ['user'] });
      
      // Redirect to dashboard
      navigate('/');
    },
  });
}

