// config.ts
export const AUTH_API_BASE = process.env.AUTH_API_BASE ?? 'http://localhost:8081/api/auth';
export const DATA_API_BASE = process.env.DATA_API_BASE ?? 'http://localhost:8082/api/data';

// NEXT_PUBLIC только для публичных API (без cookies)
export const NEXT_PUBLIC_DATA_API_BASE = process.env.NEXT_PUBLIC_DATA_API_BASE ?? 'http://localhost:8082/api/data';
