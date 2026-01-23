'use client';

import axios, {type AxiosInstance} from 'axios';
import {AUTH_API_BASE} from '@/app/config';

let accessToken: string | null =
    typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

export function setAccessToken(token: string | null) {
    accessToken = token;
    if (token) localStorage.setItem('accessToken', token);
    else localStorage.removeItem('accessToken');
}

export const getAccessToken = () => {
    return localStorage.getItem('accessToken') ? localStorage.getItem('accessToken') : null
}

export const deleteAccessToken = () => {
    if (localStorage.getItem('accessToken') != null) {
        localStorage.removeItem('accessToken');
    }
}

export function createApiClient(baseURL: string): AxiosInstance {
    const api = axios.create({
        baseURL,
        withCredentials: true,
    });

    api.interceptors.request.use(
        config => {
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

    async function refreshAccessToken() {
        const resp = await axios.post(
            `${AUTH_API_BASE}/refresh`,
            {},
            {withCredentials: true}
        );
        const newToken: string | null = resp.data?.accessToken ?? null;
        setAccessToken(newToken);
        return newToken;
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
                setAccessToken(null);
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }
    );

    return api;
}
