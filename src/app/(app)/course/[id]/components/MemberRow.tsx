import type {ICourseMembers} from "@/types/course.interface";
import {Avatar, Box, Skeleton, Tooltip, Typography} from "@mui/material";
import React, {useMemo, useState} from "react";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

interface MemberRowProps {
    member: ICourseMembers;
}

const AvatarSkeleton = ({size = 40}: { size?: number }) => (
    <Skeleton
        variant="circular"
        sx={{width: size, height: size}}
        animation="wave"
    />
);

const MemberRow = ({member}: MemberRowProps) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    const displayName = useMemo(() => {
        if (member.firstName || member.lastName) {
            return `${member.firstName || ''} ${member.lastName || ''}`.trim();
        }
        return `${member.userId.slice(-6)}`;
    }, [member.firstName, member.lastName, member.userId]);

    const avatarInitials = useMemo(() => {
        if (member.firstName || member.lastName) {
            const firstName = member.firstName?.[0]?.toUpperCase() || '';
            const lastName = member.lastName?.[0]?.toUpperCase() || '';
            return firstName + lastName || 'U';
        }
        return 'U';
    }, [member.firstName, member.lastName, member.userId]);

    const renderAvatar = () => {
        if (member.avatarUrl && !imageLoaded) {
            return (
                <>
                    <AvatarSkeleton size={40}/>
                    <Avatar
                        src={member.avatarUrl}
                        onLoad={handleImageLoad}
                        sx={{
                            position: 'absolute',
                            width: 40,
                            height: 40,
                            opacity: 0,
                        }}
                    >
                        {avatarInitials}
                    </Avatar>
                </>
            );
        }

        return (
            <Avatar src={!member.avatarUrl ? undefined : member.avatarUrl}>
                {avatarInitials}
            </Avatar>
        );
    };

    return (
        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
            <Box sx={{position: 'relative', width: 40, height: 40}}>
                {renderAvatar()}
            </Box>

            <Tooltip title={`${displayName} (${member.email})`}>
                <Box sx={{flex: 1, minWidth: 0}}>
                    <Typography
                        variant="body1"
                        noWrap
                    >
                        {displayName}
                    </Typography>
                </Box>
            </Tooltip>

            <Tooltip title={member.statusLabel}>
                <InfoOutlinedIcon fontSize="small" sx={{display: {xs: 'none', md: 'block'}}} />
            </Tooltip>
        </Box>
    );
};

export default MemberRow;