import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { clearTokens } from '@/utils/auth';

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async () => {
      // Clear tokens
      clearTokens();
      
      // Invalidate user query
      queryClient.invalidateQueries({ queryKey: ['user'] });
      
      // Redirect to login
      navigate('/login');
    },
  });
}

