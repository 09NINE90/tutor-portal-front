import type {ICourseMembers} from "@/types/course.interface";
import {Box, Tooltip, Typography} from "@mui/material";
import React, {useMemo, useState} from "react";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import RenderAvatar from "@/components/utils/RenderAvatar";

interface MemberRowProps {
    member: ICourseMembers;
}

const MemberRow = ({member}: MemberRowProps) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    const displayName = useMemo(() => {
        if (member.firstName || member.lastName) {
            return `${member.lastName || ''} ${member.firstName || ''}`.trim();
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

    return (
        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
            <Box sx={{position: 'relative', width: 40, height: 40}}>
                <RenderAvatar
                    avatarUrl={member.avatarUrl}
                    avatarInitials={avatarInitials}
                    imageLoaded={imageLoaded}
                    handleImageLoad={handleImageLoad}
                />
            </Box>
            <Tooltip title={`${displayName} (${member.email || 'Почта не указана'})`}>
                <Box sx={{flex: 1, minWidth: 0}}>
                    <Typography
                        variant="body1"
                        noWrap
                        fontWeight={member.isMe ? 600 : 500}
                        color={member.isMe ? 'primary' : 'textPrimary'}
                    >
                        {member.isMe ? `Вы (${displayName})` : `${displayName}`}
                    </Typography>
                </Box>
            </Tooltip>

            <Tooltip title={member.statusLabel}>
                <InfoOutlinedIcon fontSize="small" sx={{display: {xs: 'none', md: 'block'}}}/>
            </Tooltip>
        </Box>
    );
};

export default MemberRow;