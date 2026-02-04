import {Slider} from "@mui/material";

interface Props {
    value: number | null;
    label: string;
    setValue: (value: number) => void;
    maxValue?: number;
    minValue?: number;
    step?: number;
}

const CustomSlider = ({
                          value,
                          label,
                          setValue,
                          maxValue = 100,
                          minValue = 0,
                          step = 1,
                      }: Props) => {
    return (
        <Slider
            value={value ?? minValue}
            onChange={(_, newValue) => setValue(newValue as number)}
            min={minValue}
            max={maxValue}
            step={step}
            valueLabelDisplay="auto"
            valueLabelFormat={label}
            size="medium"
            sx={{
                mt: 1,
                mb: 1,
                '& .MuiSlider-valueLabel': {
                    backgroundColor: 'primary.main',
                    '&:before': {borderColor: 'primary.main'}
                }
            }}
            aria-label="Оценка задания"
        />
    )
};

export default CustomSlider;