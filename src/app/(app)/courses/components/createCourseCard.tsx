import {Card, CardActionArea, CardContent, Typography, Box} from '@mui/material';

export default function CreateCourseCard({onClick}: { onClick: () => void }) {
    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderStyle: 'dashed',
                borderColor: 'primary.main',
                color: 'primary.main',
            }}
        >
            <CardActionArea
                onClick={onClick}
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    p: 2,
                }}
            >
                <Typography variant="h6" align="center">
                    Создать курс
                </Typography>
                <Typography variant="body2" color="text.secondary" align="center">
                    Нажмите, чтобы добавить новый курс
                </Typography>
            </CardActionArea>
        </Card>
    );
}
