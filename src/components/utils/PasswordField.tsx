import {IconButton, InputAdornment, TextField, Zoom} from "@mui/material";
import {Visibility, VisibilityOff} from "@mui/icons-material";
import React from "react";

interface Props {
    label?: string;
    password: string,
    setPassword: (newPassword: string) => void,
    fieldErrors?: Record<string, string[]>,

}

const PasswordField = ({
                           label = "Пароль",
                           password,
                           setPassword,
                           fieldErrors,
                       }: Props) => {

    const [showPassword, setShowPassword] = React.useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);

    return (
        <TextField
            label={label}
            type={showPassword ? 'text' : 'password'}
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!fieldErrors?.password}
            helperText={fieldErrors?.password?.[0] ?? ''}
            autoComplete="new-password"
            slotProps={{
                input: {
                    endAdornment:
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={
                                    showPassword ? 'hide the password' : 'display the password'
                                }
                                onClick={handleClickShowPassword}
                                edge="end"
                            >
                                <Zoom in={showPassword} timeout={300}>
                                    <VisibilityOff
                                        sx={{
                                            position: 'absolute',
                                            right: 10,
                                            '&:hover': {
                                                color: 'primary.main',
                                            }
                                        }}
                                    />
                                </Zoom>
                                <Zoom in={!showPassword} timeout={300}>
                                    <Visibility
                                        sx={{
                                            position: 'absolute',
                                            right: 10,
                                            '&:hover': {
                                                color: 'primary.main',
                                            }
                                        }}
                                    />
                                </Zoom>
                            </IconButton>
                        </InputAdornment>,
                },
            }}
        />
    );
}

export default PasswordField;