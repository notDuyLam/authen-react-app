import axios, { type AxiosRequestConfig } from 'axios';
import {
	getAccessToken,
	setAccessToken,
	getRefreshToken,
	setRefreshToken,
} from '@/lib/authStorage';

const baseURL: string = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const api = axios.create({ baseURL });

let isRefreshing = false;
let queue: { resolve: (v?: unknown) => void; reject: (e: unknown) => void }[] = [];

api.interceptors.request.use((config) => {
	const token = getAccessToken();
	if (token) {
		config.headers = config.headers || {};
		(config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
	}
	return config;
});

api.interceptors.response.use(
	(res) => res,
	async (error) => {
		const original = error.config as (AxiosRequestConfig & { _retry?: boolean });
		const url = (original.url || '').toString();
		const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/refresh') || url.includes('/auth/logout');
		if (error.response?.status === 401 && !original._retry && !isAuthEndpoint) {
			if (isRefreshing) {
				await new Promise((resolve, reject) => queue.push({ resolve, reject }));
				return api(original);
			}
			original._retry = true;
			try {
				isRefreshing = true;
				const rt = getRefreshToken();
				if (!rt) throw new Error('No refresh token');
				const { data } = await api.post('/auth/refresh', { refreshToken: rt });
				setAccessToken(data.accessToken ?? null);
				setRefreshToken(data.refreshToken ?? rt);
				queue.forEach((p) => p.resolve());
				queue = [];
				return api(original);
			} catch (e) {
				queue.forEach((p) => p.reject(e));
				queue = [];
				setAccessToken(null);
				setRefreshToken(null);
				window.location.assign('/login');
				return Promise.reject(e);
			} finally {
				isRefreshing = false;
			}
		}
		return Promise.reject(error);
	}
);
