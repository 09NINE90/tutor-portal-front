import React, {Suspense} from 'react';
import ThemeRegistry from '@/components/ThemeRegistry/EmotionCache';
import type {Metadata, Viewport} from 'next';
import {PORTAL_TITLE} from "@/constants";
import Script from "next/script";
import YandexMetricaProvider from "@/components/utils/YandexMetricaProvider";

export const metadata: Metadata = {
    title: PORTAL_TITLE,
    description: 'Образовательная платформа для курсов и репетиторства',
    openGraph: {
        title: PORTAL_TITLE,
        description: 'Образовательная платформа для курсов и репетиторства',
        url: 'https://tutor.razum0ff.ru',
        siteName: PORTAL_TITLE,
        images: [
            {
                url: 'https://tutor.razum0ff.ru/icon-512.png',
                width: 512,
                height: 512,
            },
        ],
        locale: 'ru_RU',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: PORTAL_TITLE,
        description: 'Образовательная платформа для курсов и репетиторства',
    },
    robots: {
        index: true,
        follow: true,
    },
    appleWebApp: {
        capable: true,
        title: PORTAL_TITLE,
        statusBarStyle: 'black-translucent',
    },
    applicationName: PORTAL_TITLE,
    formatDetection: {
        telephone: false,
    },
    category: 'education',
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: [
        {media: "(prefers-color-scheme: light)", color: "#ffffff"},
        {media: "(prefers-color-scheme: dark)", color: "#161b22"},
    ],
    colorScheme: 'light dark',
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
        <head>
            <link rel="icon" href="https://tutor.razum0ff.ru/favicon.ico" />
            <link rel="icon" type="image/png" sizes="96x96" href="https://tutor.razum0ff.ru/favicon-96x96.png" />
            <link rel="apple-touch-icon" href="https://tutor.razum0ff.ru/icon-192.png" />
            <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#2e7d32" />
            <link rel="manifest" href="/public/manifest.json" />

            {/* Яндекс.Метрика */}
            <Script id="yandex-metrika" strategy="afterInteractive">
                {`
                    (function(m,e,t,r,i,k,a){
                        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                        m[i].l=1*new Date();
                        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
                        })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=106686064', 'ym');

                    ym(106686064, 'init', {
                        ssr:true,
                        webvisor:true,
                        clickmap:true,
                        ecommerce:"dataLayer",
                        accurateTrackBounce:true,
                        trackLinks:true
                    });
                `}
            </Script>
        </head>
        <body>
        <Suspense fallback={null}>
            <YandexMetricaProvider/>
        </Suspense>
        <ThemeRegistry options={{key: 'mui'}}>
            {children}
        </ThemeRegistry>
        <noscript>
            <div>
                <img
                    src="https://mc.yandex.ru/watch/106686064"
                    style={{position: 'absolute', left: '-9999px'}}
                    alt=""
                />
            </div>
        </noscript>
        </body>
        </html>
    );
}