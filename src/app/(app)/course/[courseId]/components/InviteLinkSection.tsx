import {Box, Button, CircularProgress, Typography} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import type {InviteLinkRsDto} from "@/types/course.interface";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";

interface InviteLinkSectionProps {
    loadingLink: boolean;
    inviteLink: InviteLinkRsDto | null;
    creatingLink: boolean;
    createInviteLink: () => void;
    handleCopy: () => void;
    copied: boolean;
}

const InviteLinkSection = ({
                               loadingLink,
                               inviteLink,
                               creatingLink,
                               createInviteLink,
                               handleCopy,
                               copied
                           }: InviteLinkSectionProps) => {
    if (loadingLink) {
        return (
            <Box sx={{mt: 4, display: 'flex', alignItems: 'center'}}>
                <CircularProgress size={20} sx={{mr: 1}}/>
                <Typography variant="body1" color="text.primary">
                    Ищем пригласительную ссылку...
                </Typography>
            </Box>
        );
    }

    if (!inviteLink && !creatingLink) {
        return (
            <Box sx={{mt: 4, display: 'flex', justifyContent: 'space-between',flexDirection: {xs: 'column', md: 'row'}, alignItems: 'center'}}>
                <Typography variant="body1" color="text.primary">
                    Нет пригласительных ссылок
                </Typography>
                <Button
                    size="small"
                    onClick={createInviteLink}
                    loading={creatingLink}
                    disabled={creatingLink}
                    variant="contained"
                    sx={{mt: {xs: 1, md: 0}, width: {xs: '100%', md: 130} }}
                >
                    {creatingLink ? 'Создаем' : 'Создать'}
                </Button>
            </Box>
        );
    }

    if (creatingLink) {
        return (
            <Box sx={{mt: 4, display: 'flex', alignItems: 'center'}}>
                <CircularProgress size={20} sx={{mr: 1}}/>
                <Typography variant="body1" color="text.primary">
                    Создаем пригласительную ссылку...
                </Typography>
            </Box>
        )
    }

    return (
        <Box sx={{mt: 4}}>
            <Typography variant="body1" color="textPrimary" gutterBottom>
                Готовая пригласительная ссылка
            </Typography>
            <Box sx={{display: 'flex', gap: 1, alignItems: 'center'}}>
                <Typography
                    variant="body2"
                    noWrap
                    color="info"
                    sx={{flex: 1, fontFamily: 'monospace'}}
                >
                    {inviteLink?.inviteLink}
                </Typography>
                <Button
                    size="small"
                    onClick={handleCopy}
                    variant={copied ? "contained" : "text"}
                    color={copied ? "success" : "primary"}
                    sx={{p: 1, transition: 'all 0.2s ease'}}
                >
                    {copied ? (
                        <CheckIcon fontSize="small" sx={{color: 'text.primary'}}/>
                    ) : (
                        <ContentCopyIcon fontSize="small" sx={{color: 'text.primary'}}/>
                    )}
                </Button>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{mt: 0.5, display: 'block'}}>
                Использовано: {inviteLink?.usesCount} из {inviteLink?.maxUses ?? 'Бесконечность'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{mt: 0.5, display: 'block'}}>
                Действительна до: {toLocaleDateTime(inviteLink?.expiresAt)}
            </Typography>
        </Box>
    );
};

export default InviteLinkSection;