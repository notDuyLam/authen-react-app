import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/api/axiosInstance';
import { hasAccessToken } from '@/utils/auth';

interface User {
  id: string;
  email: string;
}

export function useUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: async (): Promise<User> => {
      const response = await axiosInstance.get('/user');
      return response.data;
    },
    enabled: hasAccessToken(),
    retry: false,
  });
}

