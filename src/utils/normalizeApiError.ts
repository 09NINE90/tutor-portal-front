'use client';

import type {ApiError} from "@/types/apiError.interface";

export function normalizeApiError(error: any): ApiError {
    if (error?.response?.data) {
        const data = error.response.data;
        return {
            timestamp: data.timestamp || new Date(),
            status: data.status || 500,
            error: data.error || 'UNKNOWN_ERROR',
            message: data.message || error.message || 'Неизвестная ошибка',
            path: data.path || error.config?.url || '/',
            fieldErrors: data.fieldErrors || null
        };
    }

    if (error?.code || error?.message?.includes('Network')) {
        return {
            timestamp: new Date(),
            status: 0,
            error: 'NETWORK_ERROR',
            message: error.message || 'Ошибка сети. Проверьте соединение.',
            path: '/'
        };
    }

    if (error?.digest || typeof error === 'string') {
        return {
            timestamp: new Date(),
            status: 500,
            error: 'CLIENT_ERROR',
            message: error.message || String(error) || 'Клиентская ошибка',
            path: window.location.pathname
        };
    }

    return {
        timestamp: new Date(),
        status: 500,
        error: 'UNKNOWN_ERROR',
        message: 'Неожиданная ошибка',
        path: '/'
    };
}
