import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { fetchMe, login, logout, type LoginBody } from '@/lib/authApi';
import { getAccessToken } from '@/lib/authStorage';

export function useLogin() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: (body: LoginBody) => login(body),
		onSuccess: () => qc.invalidateQueries({ queryKey: ['me'] }),
	});
}

export function useLogout() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: () => logout(),
		onSuccess: () => qc.resetQueries(),
	});
}

export function useMe(enabled = true) {
	return useQuery({
		queryKey: ['me'],
		queryFn: fetchMe,
		enabled,
		retry: (count: number, err: unknown) => {
			const e = err as AxiosError | undefined;
			if (e?.response?.status === 401 || e?.response?.status === 403) return false;
			return count < 2;
		},
	});
}

export function useHasAccess() {
	return !!getAccessToken();
}
