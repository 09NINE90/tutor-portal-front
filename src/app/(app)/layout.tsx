'use client';

import React from 'react';
import {AppLayout} from '@/components/layouts/AppLayout';

export default function AppGroupLayout({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    return (
        <AppLayout>
            {children}
        </AppLayout>
    );
}