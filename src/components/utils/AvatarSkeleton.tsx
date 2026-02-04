import {Skeleton} from "@mui/material";
import React from "react";

const AvatarSkeleton = ({size = 40}: { size?: number }) => (
    <Skeleton
        variant="circular"
        sx={{width: size, height: size}}
        animation="wave"
    />
);

export default AvatarSkeleton;