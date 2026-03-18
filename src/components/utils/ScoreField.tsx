import {TextField, Typography} from "@mui/material";
import React from "react";
import {getPointByValueTextOnly} from "@/utils/textUtils";

interface Props {
    width?: string | number | Record<string, string | number>;
    size?: "small" | "medium";
    value: number | null;
    maxValue?: number;
    setValue: (value: number) => void;

}

const ScoreField = ({width = 150, size = "small", value, maxValue = 100, setValue}: Props) => {

    const normalizeNumber = (input: string | number): number => {
        const str = String(input).trim();
        if (!str) return 0;

        const cleanStr = str.replace(/^0+/, '') || '0';
        const num = Number(cleanStr);

        return isNaN(num) ? 0 : num;
    };

    const handleSetValue = (rawValue: string) => {
        setValue(normalizeNumber(rawValue));
    };

    return (
        <TextField
            type="number"
            size={size}
            label={value !== null && value > maxValue ? `Максимум ${maxValue}` : null}
            value={value?.toString()}
            onChange={(e) => handleSetValue(e.target.value)}
            placeholder="0"
            slotProps={{
                input:
                    {
                        endAdornment:
                            <Typography variant="caption" color="text.secondary">
                                {getPointByValueTextOnly(value)}
                            </Typography>
                    }
            }}
            sx={{
                width: {width},
            }}
            error={value !== null && value > maxValue}
        />
    );
}

export default ScoreField;