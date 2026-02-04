import AvatarSkeleton from "@/components/utils/AvatarSkeleton";
import {Avatar} from "@mui/material";
import React from "react";

interface AvatarProps {
    avatarSize?: number;
    avatarUrl: string | null;
    avatarInitials: string;
    imageLoaded: boolean;
    handleImageLoad: () => void;
}

export const RenderAvatar = ({
                                 avatarSize = 40,
                                 avatarUrl, avatarInitials,
                                 imageLoaded, handleImageLoad
                             }: AvatarProps) => {
    if (avatarUrl && !imageLoaded) {
        return (
            <>
                <AvatarSkeleton size={avatarSize}/>
                <Avatar
                    src={avatarUrl}
                    onLoad={handleImageLoad}
                    sx={{
                        position: 'absolute',
                        width: {avatarSize},
                        height: {avatarSize},
                        opacity: 0,
                    }}
                >
                    {avatarInitials}
                </Avatar>
            </>
        );
    }

    return (
        <Avatar src={!avatarUrl ? undefined : avatarUrl}>
            {avatarInitials}
        </Avatar>
    );
};

export default RenderAvatar;