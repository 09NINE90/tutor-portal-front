// config.ts
export const AUTH_API_BASE = process.env.AUTH_API_BASE ?? 'http://localhost:8081/api/auth';
export const USER_API_BASE = process.env.USER_API_BASE ?? 'http://localhost:8081/api/user';
export const COURSES_API_BASE = process.env.COURSES_API_BASE ?? 'http://localhost:8082/api/courses';

// NEXT_PUBLIC только для публичных API (без cookies)
export const NEXT_PUBLIC_COURSES_API_BASE = process.env.NEXT_PUBLIC_COURSES_API_BASE ?? 'http://localhost:8082/api/courses';
