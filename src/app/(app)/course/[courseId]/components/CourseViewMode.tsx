import {Box, CardContent, Typography, Tooltip, Avatar, Skeleton} from "@mui/material";
import React from "react";
import PanoramaOutlinedIcon from "@mui/icons-material/PanoramaOutlined";
import EditIcon from "@mui/icons-material/Edit";

interface CourseViewModeProps {
    isMobile: boolean;
    displayImageUrl: string | null;
    displayTitle: string;
    displayDescription: string;
    imageLoaded: boolean;
    canUpdateCourse: boolean;
    onEditClick: () => void;
    onImageLoad: () => void;
}

const CourseViewMode: React.FC<CourseViewModeProps> = ({
                                                                  isMobile,
                                                                  displayImageUrl,
                                                                  displayTitle,
                                                                  displayDescription,
                                                                  imageLoaded,
                                                                  canUpdateCourse,
                                                                  onEditClick,
                                                                  onImageLoad
                                                              }) => {
    return (
        <Box>
            <Box sx={{position: 'relative', height: {xs: 200, md: 320}}}>
                {!imageLoaded && displayImageUrl && (
                    <Skeleton
                        variant='rectangular'
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            zIndex: 1,
                            bgcolor: 'background.paper',
                        }}
                        animation="wave"
                    />
                )}
                <Avatar
                    src={displayImageUrl || undefined}
                    onLoad={displayImageUrl ? onImageLoad : undefined}
                    variant="square"
                    sx={{
                        width: '100%',
                        height: '100%',
                        opacity: (imageLoaded || !displayImageUrl) ? 1 : 0,
                        bgcolor: 'background.paper',
                        '& img': {
                            objectFit: 'cover',
                            objectPosition: 'center 10%',
                        },
                    }}
                >
                    <PanoramaOutlinedIcon sx={{fontSize: {xs: 100, md: 150}, color: 'text.secondary'}}/>
                </Avatar>

                {canUpdateCourse && (
                    <Tooltip title="Редактировать курс">
                        <Box
                            onClick={onEditClick}
                            sx={{
                                position: 'absolute',
                                p: 1,
                                top: 20,
                                right: 20,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease-in-out',
                                bgcolor: 'background.paper',
                                width: 40,
                                height: 40,
                                borderRadius: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                '&:hover': {
                                    scale: 1.1,
                                    bgcolor: 'action.hover',
                                }
                            }}
                        >
                            <EditIcon sx={{color: 'text.primary'}}/>
                        </Box>
                    </Tooltip>
                )}
            </Box>

            <CardContent sx={{p: {xs: 3, md: 4}}}>
                <Typography
                    variant={isMobile ? "h5" : "h4"}
                    component="h1"
                    gutterBottom
                    sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        mb: 2
                    }}
                >
                    {displayTitle}
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                        lineHeight: 1.6,
                        fontSize: {xs: '1rem', md: '1.1rem'},
                        whiteSpace: 'pre-wrap'
                    }}
                >
                    {displayDescription}
                </Typography>
            </CardContent>
        </Box>
    );
};

export default CourseViewMode;