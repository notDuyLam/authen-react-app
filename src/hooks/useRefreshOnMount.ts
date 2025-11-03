import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { getRefreshToken, setTokens, clearTokens } from '@/utils/auth';

export function useRefreshOnMount() {
  const [isInitializing, setIsInitializing] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    const initializeAuth = async () => {
      const refreshToken = getRefreshToken();

      if (!refreshToken) {
        setIsInitializing(false);
        return;
      }

      try {
        // Use plain axios (not axiosInstance) to avoid interceptor during initialization
        const response = await axios.post('/api/refresh', {
          refresh_token: refreshToken,
        });

        const { access_token } = response.data;

        if (access_token) {
          // Update tokens
          setTokens(access_token, refreshToken);
          // Invalidate user query to refetch
          queryClient.invalidateQueries({ queryKey: ['user'] });
        } else {
          // No access token in response
          console.error('Refresh failed: No access token in response');
          clearTokens();
        }
      } catch (error) {
        // Refresh failed, clear tokens
        console.error('Refresh failed:', error);
        clearTokens();
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();
  }, [queryClient]);

  return { isInitializing };
}

