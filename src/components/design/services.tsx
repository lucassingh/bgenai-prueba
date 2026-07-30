import { Box, Typography } from "@mui/material";
import brainwaveWhiteSymbol from "../../assets/landing/newLanding/brainwave-symbol.svg";
import gradient from "../../assets/landing/newLanding/gradient.png";
import play from "../../assets/landing/newLanding/play.svg";
import ChatBubbleWing from "./ChatBubbleWing";

export const Gradient = () => {
    return (
        <Box
            sx={{
                position: 'absolute',
                top: 0,
                left: '-10rem',
                width: '56.625rem',
                height: '56.625rem',
                opacity: 0.5,
                mixBlendMode: 'color-dodge',
                pointerEvents: 'none'
            }}
        >
            <Box
                component="img"
                src={gradient}
                alt="Gradient"
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '79.5625rem',
                    maxWidth: '79.5625rem',
                    height: '88.5625rem',
                    transform: 'translate(-50%, -50%)'
                }}
            />
        </Box>
    );
};

export const PhotoChatMessage = () => {
    return (
        <Box
            sx={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                maxWidth: '17.5rem',
                py: '1.5rem',
                px: '2rem',
                bgcolor: '#0AB6BC',
                borderRadius: '0.5rem 0.5rem 0.5rem 0',
                fontFamily: 'monospace',
                fontSize: '1rem',
                '@media (min-width: 1024px)': {
                    top: '4rem',
                    right: '8.75rem'
                }
            }}
        >
            Adaptable a cualquier necesidad
            <ChatBubbleWing
                sx={{
                    position: 'absolute',
                    left: '100%',
                    bottom: 0
                }}
            />
        </Box>
    );
};

export const VideoChatMessage = () => {
    return (
        <Box
            sx={{
                position: 'absolute',
                top: '2rem',
                left: '3.125rem',
                width: '100%',
                maxWidth: '14rem',
                pt: '0.625rem',
                pr: '0.625rem',
                pb: '1.75rem',
                pl: '1.25rem',
                bgcolor: 'background.paper',
                borderRadius: '0.5rem 0.5rem 0 0.5rem',
                fontFamily: 'monospace',
                fontSize: '1rem',
                '@media (min-width: 768px)': {
                    maxWidth: '17.5rem'
                }
            }}
        >
            Video generated!
            <Box
                sx={{
                    position: 'absolute',
                    left: '1.25rem',
                    bottom: '-1.125rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '2.25rem',
                    height: '2.25rem',
                    bgcolor: 'primary.main',
                    borderRadius: '0.75rem'
                }}
            >
                <Box
                    component="img"
                    src={brainwaveWhiteSymbol}
                    alt="Brainwave"
                    sx={{ width: 26, height: 26 }}
                />
            </Box>
            <Typography
                variant="caption"
                sx={{
                    position: 'absolute',
                    right: '0.625rem',
                    bottom: '0.25rem',
                    fontSize: '0.625rem',
                    color: 'text.secondary',
                    textTransform: 'uppercase'
                }}
            >
                just now
            </Typography>
            <ChatBubbleWing
                sx={{
                    position: 'absolute',
                    right: '100%',
                    bottom: 0,
                    transform: 'scaleX(-1)'
                }}
                pathClassName="fill-n-6"
            />
        </Box>
    );
};

export const VideoBar = () => {
    return (
        <Box
            sx={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                p: '1.5rem'
            }}
        >
            <Box
                component="img"
                src={play}
                alt="Play"
                sx={{ width: 24, height: 24, mr: '0.75rem' }}
            />

            <Box sx={{ flex: 1, bgcolor: '#D9D9D9' }}>
                <Box sx={{ width: '50%', height: '0.125rem', bgcolor: 'primary.main' }}></Box>
            </Box>
        </Box>
    );
};
