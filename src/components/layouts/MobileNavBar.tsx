'use client';

import React from 'react';
import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
} from '@mui/material';
import {usePathname, useRouter} from "next/navigation";
import {navItems} from "@/components/routes/navItems";
import UsersIcon from "@/components/icons/UsersIcon";
import LayoutIcon from "@/components/icons/LayoutIcon";

const iconMap = {
    courses: <LayoutIcon/>,
    profile: <UsersIcon/>,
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
                bottom: { xs: 15, sm: 20 },
                left: '50%',
                transform: 'translateX(-50%)',
                width: { xs: '95%', sm: 400 },
                borderRadius: 24,

                backgroundColor: (theme) => theme.palette.background.paper,

                boxShadow: '0 -4px 20px 0 rgba(0,0,0,0.5)',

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
                    backgroundColor: 'transparent',
                    display: 'flex',
                    justifyContent: 'space-between',

                    '& .MuiBottomNavigationAction-root': {
                        minWidth: 'auto',
                        padding: '6px 0',

                        color: (theme) => theme.palette.text.secondary,

                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',

                        '&:hover': {
                            color: (theme) => theme.palette.primary.main,
                            backgroundColor: (theme) => theme.palette.action.hover,
                        },

                        '&.Mui-selected': {
                            color: (theme) => theme.palette.primary.main,
                            backgroundColor: (theme) => theme.palette.action.selected,
                            borderRadius: 24,
                            margin: '4px',
                        },

                        '& .MuiBottomNavigationAction-label': {
                            fontSize: '0.75rem',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        },

                        '&.Mui-selected .MuiBottomNavigationAction-label': {
                            fontWeight: 600,
                        },
                    },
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