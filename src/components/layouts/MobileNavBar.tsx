'use client';

import React from 'react';
import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
    Badge
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    MenuBook as LessonsIcon,
    People as StudentsIcon,
    Notifications as NotificationsIcon
} from '@mui/icons-material';

export function MobileNavBar() {
    const [value, setValue] = React.useState(0);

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
                onChange={(event, newValue) => {
                    setValue(newValue);
                }}
                sx={{
                    '& .MuiBottomNavigationAction-root': {
                        minWidth: 'auto',
                        padding: '6px 0'
                    }
                }}
            >
                <BottomNavigationAction
                    label="Dashboard"
                    icon={<DashboardIcon />}
                />
                <BottomNavigationAction
                    label="Lessons"
                    icon={<LessonsIcon />}
                />
                <BottomNavigationAction
                    label="Students"
                    icon={<StudentsIcon />}
                />
                <BottomNavigationAction
                    label="Alerts"
                    icon={
                        <Badge badgeContent={98} color="error">
                            <NotificationsIcon />
                        </Badge>
                    }
                />
            </BottomNavigation>
        </Paper>
    );
}