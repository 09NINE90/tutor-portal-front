import {Box, Container, Divider, Stack, Typography} from "@mui/material";
import {PORTAL_TITLE} from "@/constants";

const Footer = () => {
    return (
        <Box sx={{
            py: 6,
            bgcolor: 'background.paper',
            borderTop: 1,
            borderColor: 'divider',
            pb: {xs: 12, md: 6},
        }}>
            <Container maxWidth="lg">
                <Stack spacing={2} alignItems="center" textAlign="center">
                    <Typography variant="h6"
                                color='textPrimary'
                                fontWeight={600}
                    >
                        {PORTAL_TITLE}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        © 2026 {PORTAL_TITLE}. Все права защищены. Разработано в России.
                    </Typography>
                    <Divider sx={{width: 200}}/>
                    <Typography variant="caption" color="text.secondary">
                        Powered by @razumoff
                    </Typography>
                </Stack>
            </Container>
        </Box>
    );
};

export default Footer;