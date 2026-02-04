import type {StudentProfile} from "@/types/task.interface";
import React, {useMemo, useState} from "react";
import {Box, Tooltip, Typography} from "@mui/material";
import RenderAvatar from "@/components/utils/RenderAvatar";

const SubmissionStudent = ({student}: { student: StudentProfile }) => {

    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    const displayName = useMemo(() => {
        if (student.firstName || student.lastName) {
            return `${student.firstName || ''} ${student.lastName || ''}`.trim();
        }
        return `${student.firstName.slice(-6)}`;
    }, [student.firstName, student.lastName]);

    const avatarInitials = useMemo(() => {
        if (student.firstName || student.lastName) {
            const firstName = student.firstName?.[0]?.toUpperCase() || '';
            const lastName = student.lastName?.[0]?.toUpperCase() || '';
            return firstName + lastName || 'U';
        }
        return 'U';
    }, [student.firstName, student.lastName]);


    return (
        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
            <Box sx={{position: 'relative', width: 40, height: 40}}>
                <RenderAvatar
                    avatarUrl={student.avatarUrl}
                    avatarInitials={avatarInitials}
                    imageLoaded={imageLoaded}
                    handleImageLoad={handleImageLoad}
                />
            </Box>

            <Tooltip title={`${displayName} (${student.email})`}>
                <Box sx={{flex: 1, minWidth: 0}}>
                    <Typography
                        variant="body1"
                        noWrap
                    >
                        {displayName}
                    </Typography>
                </Box>
            </Tooltip>
        </Box>
    );
};

export default SubmissionStudent;