'use client';

import axios, {type AxiosInstance} from 'axios';
import {AUTH_API_BASE} from '@/app/config';

interface AuthData {
    accessToken: string | null;
    permissions: string[] | null;
}

const AUTH_DATA_KEY = 'authData';

export const setAuthData = (token: string | null, permissions: string[] | null) => {
    const data: AuthData = {accessToken: token, permissions: permissions};

    if (token && permissions) {
        localStorage.setItem(AUTH_DATA_KEY, JSON.stringify(data));
    } else {
        localStorage.removeItem(AUTH_DATA_KEY);
    }
};

export const getAuthData = (): AuthData => {
    try {
        const data = localStorage.getItem(AUTH_DATA_KEY);
        return data ? JSON.parse(data) : {accessToken: null, permissions: null};
    } catch {
        return {accessToken: null, permissions: null};
    }
};

export const getAccessToken = () => getAuthData().accessToken;
export const getPermissions = () => getAuthData().permissions || [];
export const deleteAuthData = () => localStorage.removeItem(AUTH_DATA_KEY);

export const createApiClient = (baseURL: string): AxiosInstance => {
    const api = axios.create({
        baseURL,
        withCredentials: true,
    });

    api.interceptors.request.use(
        config => {
            const accessToken = getAccessToken();
            if (accessToken) {
                config.headers = config.headers ?? {};
                config.headers.Authorization = `Bearer ${accessToken}`;
            }
            return config;
        },
        error => Promise.reject(error)
    );

    let isRefreshing = false;
    let failedRequestsQueue: Array<{
        resolve: (token: string | null) => void;
        reject: (err: any) => void;
    }> = [];

    const processQueue = (error: any, newToken: string | null = null) => {
        failedRequestsQueue.forEach(promise => {
            if (error) promise.reject(error);
            else promise.resolve(newToken);
        });
        failedRequestsQueue = [];
    };

    const refreshAccessToken = async () => {
        const res = await axios.post(
            `${AUTH_API_BASE}/refresh`,
            {},
            {withCredentials: true}
        );
        setAuthData(res.data.accessToken ?? null, res.data.permissions || null);
        return res.data.accessToken ?? null;
    }

    api.interceptors.response.use(
        response => response,
        async error => {
            const originalRequest = error.config;

            if (
                !error.response ||
                !(error.response.status === 401) ||
                originalRequest._retry
            ) {
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedRequestsQueue.push({resolve, reject});
                })
                    .then(newToken => {
                        if (newToken) {
                            originalRequest.headers = originalRequest.headers ?? {};
                            originalRequest.headers.Authorization = `Bearer ${newToken}`;
                        }
                        return api(originalRequest);
                    })
                    .catch(err => Promise.reject(err));
            }

            isRefreshing = true;
            try {
                const newToken = await refreshAccessToken();
                processQueue(null, newToken);

                if (newToken) {
                    originalRequest.headers = originalRequest.headers ?? {};
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                }

                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                deleteAuthData();
                if (typeof window !== 'undefined' && window.location.pathname !== '/auth/login') {
                    window.location.href = '/auth/login';
                }
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }
    );

    return api;
}
