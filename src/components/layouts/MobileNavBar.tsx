'use client';

import React from 'react';
import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
} from '@mui/material';
import {usePathname, useRouter} from "next/navigation";
import {navItems} from "@/components/routes/navItems";
import {
    MenuBook as CoursesIcon,
    Person as ProfileIcon,
} from '@mui/icons-material';

const iconMap = {
    courses: <CoursesIcon/>,
    profile: <ProfileIcon/>,
} as const;

export function MobileNavBar() {
    const router = useRouter();
    const pathname = usePathname();

    const currentIndex = navItems.findIndex(i => pathname.startsWith(i.href));
    const [value, setValue] = React.useState(currentIndex === -1 ? 0 : currentIndex);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        router.push(navItems[newValue].href);
    };

    return (
        <Paper
            sx={{
                position: 'fixed',
                bottom: {xs: 10, sm: 20},
                left: '50%',
                right: 'auto',
                transform: 'translateX(-50%)',
                width: { xs: '95%', sm: 400 },
                borderRadius: 24,
                boxShadow: '0 -4px 20px 0 rgba(0,0,0,0.5)',

                // backgroundColor: (theme) =>
                //     theme.palette.mode === 'light'
                //         ? 'rgba(255, 255, 255, 0.30)'
                //         : 'rgba(42, 42, 42, 0.85)',  // #2A2A2A с прозрачностью
                //
                // backdropFilter: 'blur(20px) saturate(180%)',
                // WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                //
                // // ✅ Граница тоже по теме
                // border: (theme) =>
                //     theme.palette.mode === 'light'
                //         ? '1px solid rgba(255, 255, 255, 0.2)'
                //         : '1px solid rgba(255, 255, 255, 0.1)',
                //
                // isolation: 'isolate',

                zIndex: (theme) => theme.zIndex.drawer + 1,
            }}
            elevation={0}
        >
            <BottomNavigation
                showLabels
                value={value}
                onChange={handleChange}
                sx={{
                    borderRadius: 'inherit',
                    backgroundColor: 'transparent !important',
                    '& .MuiBottomNavigationAction-root': {
                        minWidth: 'auto',
                        padding: '6px 0'
                    }
                }}
            >
                {navItems.map(item => (
                    <BottomNavigationAction
                        key={item.href}
                        label={item.label}
                        icon={iconMap[item.icon as keyof typeof iconMap]}
                    />
                ))}
            </BottomNavigation>
        </Paper>

    );
}