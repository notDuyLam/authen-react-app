# React Authentication with JWT (Access + Refresh Tokens)

A React single-page application implementing secure JWT authentication with access and refresh tokens. Built with React, TypeScript, Vite, Axios, React Query, React Hook Form, Tailwind CSS, and shadcn/ui components.

## Overview

This application demonstrates a complete client-side authentication flow using JWT tokens against a real backend:

- **Access Token**: Stored in memory (lost on page refresh for security)
- **Refresh Token**: Stored in localStorage (persistent across sessions)
- Automatic token refresh when access token expires
- Protected routes that require authentication

## Backend Integration

- Base URL: `VITE_API_BASE_URL` (default `http://localhost:4000`)
- Endpoints used:
  - `POST /auth/login`
  - `POST /auth/refresh`
  - `POST /auth/logout`
  - `GET /me`

## Project Structure (key files)

```
src/
├── lib/
│   ├── api.ts               # Axios instance with interceptors and refresh queue
│   ├── authApi.ts           # Login/logout/me API wrappers
│   ├── authHooks.ts         # React Query hooks (useLogin/useLogout/useMe)
│   └── authStorage.ts       # In-memory access token + localStorage refresh token
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── Dashboard.tsx        # Protected dashboard page
│   ├── LoginForm.tsx        # Login form component
│   └── ProtectedRoute.tsx   # Route protection component
├── pages/
│   └── LoginPage.tsx
├── schemas/
│   └── auth.ts              # Yup validation schemas
├── App.tsx
└── main.tsx
```

## Setup & Installation

1. Install dependencies
```bash
npm install
```

2. Configure environment (optional)
```bash
echo VITE_API_BASE_URL=http://localhost:4000 > .env.local
```

3. Start the dev server
```bash
npm run dev
```

## Usage

- Login with a valid email and password (validated client-side and server-side)
- Dashboard shows your user info and token status
- Logout clears tokens and redirects to login

## Token Refresh

- On 401 responses, the app automatically calls `POST /auth/refresh` with the refresh token
- Pending requests are queued and retried after refresh
- If refresh fails, tokens are cleared and you’re redirected to `/login`

## Deployment

- Ensure the backend CORS allows `http://localhost:5173` (or your deployed origin)
- Set `VITE_API_BASE_URL` to your backend URL in the deployment environment

## Notes

- Access token is not persisted by design; a page reload may trigger a refresh flow on the first 401
- Ensure backend responses follow the contract: `{ accessToken, refreshToken, user }` for login and `{ accessToken, refreshToken? }` for refresh
