import {TextField, Typography} from "@mui/material";
import React from "react";

interface Props {
    value: number | null;
    maxValue?: number;
    setValue: (value: number) => void;
    
}

const ScoreField = ({value, maxValue = 100, setValue}: Props) => {
    return (
        <TextField
            type="number"
            size="small"
            value={value ?? ''}
            onChange={(e) => setValue(parseFloat(e.target.value))}
            placeholder="0"
            slotProps={{
                input:
                    {
                        endAdornment:
                            <Typography variant="caption" color="text.secondary">
                                баллов
                            </Typography>
                    }
            }}
            sx={{
                width: 110,
                '& .MuiFormHelperText-root': {
                    width: '100%',
                    mt: 1,
                    mb: 0,
                    position: 'absolute',
                    bottom: 10,
                    left: 105,
                }
            }}
            helperText={value !== null && value > maxValue && `Максимум ${maxValue}`}
            error={value !== null && value > maxValue}
        />
    );
}

export default ScoreField;