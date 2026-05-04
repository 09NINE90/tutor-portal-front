import {Avatar, IconButton} from "@mui/material";

const OauthButton = ({
                         link,
                         onClick,
                         icon_src,
                         icon_alt,
                     }: {
    link?: string;
    onClick?: () => void;
    icon_src: string;
    icon_alt: string;
}) => {

    return (
        <IconButton
            onClick={() => {
                if (onClick) {
                    onClick();
                    return;
                }
                if (link) {
                    window.location.href = link;
                }
            }}
            sx={{
                width: 45,
                height: 45,
                p: 0,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                    scale: 1.05
                }
            }}
        >
            <Avatar
                src={icon_src}
                alt={icon_alt}
                sx={{width: '100%', height: '100%'}}
            />
        </IconButton>
    );
};

export default OauthButton;