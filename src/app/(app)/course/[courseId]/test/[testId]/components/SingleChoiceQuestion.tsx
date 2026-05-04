import {FormControlLabel, Radio, RadioGroup} from "@mui/material";

interface Props {
    questionId: number;
    answers: Array<{
        id: number;
        text: string;
    }>;
    value: number | string;
    onChange: (questionId: number, answerId: number) => void;
    disabled?: boolean;
}


const SingleChoiceQuestion = ({
                            questionId,
                            answers,
                            value,
                            onChange,
                            disabled = false
                        }: Props) => {

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onChange(questionId, Number(event.target.value));
    };

    return (
        <RadioGroup
            value={value}
            onChange={handleChange}
        >
            {answers.map((answer) => (
                <FormControlLabel
                    key={answer.id}
                    value={answer.id}
                    control={<Radio disabled={disabled} />}
                    label={answer.text}
                    sx={{ mb: 1 }}
                />
            ))}
        </RadioGroup>
    );
}

export default SingleChoiceQuestion;