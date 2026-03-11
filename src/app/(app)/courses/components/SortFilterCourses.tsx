import {IconButton, Menu, MenuItem, ToggleButton, ToggleButtonGroup} from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import React, {useState} from "react";

interface Props {
    isMobile: boolean;
    sortBy: "lastViewDesc" | "createdDesc" | null;
    handleSort: (e: any, sortBy: "lastViewDesc" | "createdDesc" | null) => void;
}

const SortFilterCourses = ({isMobile, sortBy, handleSort}: Props) => {

    const [sortAnchorEl, setSortAnchorEl] = useState<HTMLElement | null>(null);

    const handleSortClick = (event: React.MouseEvent<HTMLElement>) => {
        setSortAnchorEl(event.currentTarget);
    };

    const handleSortClose = () => {
        setSortAnchorEl(null);
    };

    const isSortOpen = Boolean(sortAnchorEl);

    if (isMobile) {
        return (
            <>
                <IconButton
                    onClick={handleSortClick}
                    sx={{
                        bgcolor: 'primary.main',
                    }}
                >
                    <FilterAltIcon fontSize='medium' sx={{color: 'white'}}/>
                </IconButton>
                <Menu
                    anchorEl={sortAnchorEl}
                    open={isSortOpen}
                    onClose={handleSortClose}
                >
                    <MenuItem
                        onClick={() => {
                            handleSort(null as any, 'lastViewDesc');
                            handleSortClose();
                        }}
                        selected={sortBy === 'lastViewDesc'}
                    >
                        Недавние
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            handleSort(null as any, 'createdDesc');
                            handleSortClose();
                        }}
                        selected={sortBy === 'createdDesc'}
                    >
                        Новые
                    </MenuItem>
                </Menu>
            </>


        )
    }

    return (
        <ToggleButtonGroup
            value={sortBy}
            size="small"
            onChange={handleSort}
            exclusive
        >
            <ToggleButton value="lastViewDesc">Недавние</ToggleButton>
            <ToggleButton value="createdDesc">Новые</ToggleButton>
        </ToggleButtonGroup>
    );
}

export default SortFilterCourses;