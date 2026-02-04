import {Button, Tooltip} from "@mui/material";
import React from "react";
import type {FileDto} from "@/types/task.interface";
import {AttachFile} from "@mui/icons-material";
import {truncateText} from "@/utils/truncateText";

const FileButton = ({file}: {file : FileDto}) => {
    return (
        <Tooltip key={file.id} title={file.fileName}>
            <Button
                key={file.id}
                href={file.fileUrl}
                target="_blank"
                download={file.fileName}
                variant="outlined"
                size="small"
                startIcon={<AttachFile sx={{rotate: 45}}/>}
                sx={{textTransform: 'none'}}
            >
                {truncateText(file.fileName, 30)}
            </Button>
        </Tooltip>
    )
}

export default FileButton;