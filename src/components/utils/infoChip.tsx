import {Chip} from "@mui/material";
import React from "react";

const InfoChip = ({text}: { text: string }) => {
    return (
        <Chip
            label={text}
            color="info"
            variant="outlined"
            size="small"
            sx={{mb: 2}}
        />
    )
}

export default InfoChip;