import React from 'react';
import { Box, styled } from '@mui/material';
import { motion } from 'framer-motion';
import { logosSlider } from '../constants';

const SliderWrapper = styled(Box)({
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
});

const GradientOverlay = styled(Box)({
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '100px',
    zIndex: 2,
    pointerEvents: 'none',
    '&.left': {
        left: 0,
        background: 'linear-gradient(90deg, #0a0a0c 20%, rgba(10, 10, 12, 0) 100%)',
    },
    '&.right': {
        right: 0,
        background: 'linear-gradient(270deg, #0a0a0c 20%, rgba(10, 10, 12, 0) 100%)',
    },
    '@media (max-width: 600px)': {
        width: '50px',
    },
});

const SliderContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    overflow: 'hidden',
    padding: theme.spacing(4, 0),
}));

const SliderTrack = styled(motion.div)({
    display: 'flex',
    gap: '60px',
    alignItems: 'center',
    willChange: 'transform',
});

const LogoItem = styled(motion.div)(({ theme }) => ({
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '80px',
    width: 'auto',
    [theme.breakpoints.down('md')]: {
        height: '60px',
    },
    [theme.breakpoints.down('sm')]: {
        height: '140px',
    },
}));

const LogoImage = styled('img')({
    height: '100%',
    width: 'auto',
    objectFit: 'contain',
    filter: 'brightness(0) invert(1)',
    opacity: 0.8,
    transition: 'opacity 0.3s ease, filter 0.3s ease',
    '&:hover': {
        opacity: 1,
        filter: 'brightness(0) invert(0.8)',
    },
});

interface InfiniteLogoSliderProps {
    speed?: number;
    direction?: 'left' | 'right';
}

export const InfiniteLogoSlider: React.FC<InfiniteLogoSliderProps> = ({
    speed = 50,
    direction = 'left',
}) => {
    const triplicatedLogos = [...logosSlider, ...logosSlider, ...logosSlider, ...logosSlider, ...logosSlider];

    return (
        <SliderWrapper>
            <GradientOverlay className="left" />
            <GradientOverlay className="right" />

            <SliderContainer>
                <SliderTrack
                    animate={{
                        x: direction === 'left' ? ['0%', '-66.66%'] : ['-66.66%', '0%'],
                    }}
                    transition={{
                        duration: speed,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                >
                    {triplicatedLogos.map((logo, index) => (
                        <LogoItem key={`${index}-${logo}`}>
                            <LogoImage src={logo} alt={`Logo ${index}`} />
                        </LogoItem>
                    ))}
                </SliderTrack>
            </SliderContainer>
        </SliderWrapper>
    );
};
