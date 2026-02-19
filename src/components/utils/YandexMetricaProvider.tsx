'use client';

import {usePathname, useSearchParams} from 'next/navigation';
import {useEffect, useRef} from 'react';
import {sendYandexMetrica} from "@/utils/yandexMetrika";

const DEBOUNCE_DELAY = 300;
const IGNORE_PATHS = ['/api/', '/_next/', '/favicon.ico'];

export default function YandexMetricaProvider() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const lastTrackedRef = useRef<string>('');

    useEffect(() => {
        if (IGNORE_PATHS.some(path => pathname?.includes(path))) {
            return;
        }

        if (!pathname) return;

        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        if (typeof window === 'undefined' || !window.ym) {
            return;
        }

        const url = searchParams?.toString()
            ? `${pathname}?${searchParams.toString()}`
            : pathname;

        if (lastTrackedRef.current === url) {
            return;
        }

        timerRef.current = setTimeout(() => {
            try {
                sendYandexMetrica('hit', url)
                sendYandexMetrica('params', {
                    page_path: pathname,
                    page_title: document.title || '',
                    timestamp: new Date().toISOString()
                })
                lastTrackedRef.current = url;
            } catch (error) {
                console.error('[YM] Ошибка:', error);
            }
        }, DEBOUNCE_DELAY);

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [pathname, searchParams]);

    return null;
}