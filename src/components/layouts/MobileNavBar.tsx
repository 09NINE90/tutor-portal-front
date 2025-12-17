'use client';

import React from 'react';
import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
    Badge
} from '@mui/material';
import {
    Notifications as NotificationsIcon
} from '@mui/icons-material';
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
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
            elevation={3}
        >
            <BottomNavigation
                showLabels
                value={value}
                onChange={handleChange}
                sx={{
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
                <BottomNavigationAction
                    label="Alerts"
                    icon={
                        <Badge badgeContent={98} color="error">
                            <NotificationsIcon/>
                        </Badge>
                    }
                />
            </BottomNavigation>
        </Paper>
    );
}