export let accessToken: string | null = null;

export const getAccessToken = (): string | null => accessToken;
export const setAccessToken = (t: string | null): void => {
	accessToken = t;
};

const REFRESH_TOKEN_KEY = 'refreshToken';

export const getRefreshToken = (): string | null => {
	return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const setRefreshToken = (t: string | null): void => {
	if (t) localStorage.setItem(REFRESH_TOKEN_KEY, t);
	else localStorage.removeItem(REFRESH_TOKEN_KEY);
};
