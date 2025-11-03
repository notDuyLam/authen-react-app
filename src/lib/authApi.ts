import { api } from '@/lib/api';
import { setAccessToken, setRefreshToken } from '@/lib/authStorage';

export type LoginBody = { email: string; password: string };

export async function login(body: LoginBody) {
	const { data } = await api.post('/auth/login', body);
	setAccessToken(data.accessToken ?? null);
	setRefreshToken(data.refreshToken ?? null);
	return data.user as { id: string; email: string; name?: string };
}

export async function logout() {
	try {
		const rt = localStorage.getItem('refreshToken');
		if (rt) await api.post('/auth/logout', { refreshToken: rt });
	} finally {
		setAccessToken(null);
		setRefreshToken(null);
	}
}

export async function fetchMe() {
	const { data } = await api.get('/me');
	return data as { id: string; email: string; name?: string };
}
