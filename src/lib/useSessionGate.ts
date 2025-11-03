import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { getAccessToken, getRefreshToken, setAccessToken, setRefreshToken } from '@/lib/authStorage';

export function useSessionGate() {
	const [checking, setChecking] = useState(true);

	useEffect(() => {
		const run = async () => {
			const at = getAccessToken();
			if (at) {
				setChecking(false);
				return;
			}
			const rt = getRefreshToken();
			if (!rt) {
				setChecking(false);
				return;
			}
			try {
				const { data } = await api.post('/auth/refresh', { refreshToken: rt });
				setAccessToken(data.accessToken ?? null);
				setRefreshToken(data.refreshToken ?? rt);
			} finally {
				setChecking(false);
			}
		};
		run();
	}, []);

	return { checking };
}
