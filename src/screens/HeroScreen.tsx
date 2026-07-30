import { useEffect, useRef, useState } from 'react';
import { Box, Typography, styled, useMediaQuery, IconButton } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PlayArrow, Pause, VolumeUp, VolumeOff, Fullscreen, FullscreenExit } from '@mui/icons-material';
import logoBZ from '../assets/landing/newLanding/logoBZ.svg';
import GradientButton from "../components/StyledComponents";
import { themePalette } from '../config/theme.config';
import productVideo from '../assets/landing/newLanding/videos/BGenAI.mp4';
import backgroundVideo from '../assets/landing/newLanding/videos/video-bg2.mp4';
import LanguageSwitch from '../components/LanguageSwitch';

const GradientText = styled('span')({
    background: 'linear-gradient(45deg, #0AB6BC, #B2F326)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    fontWeight: 'bold',
    display: 'inline-block',
    fontSize: 'clamp(3rem, 8vw, 6.5rem)',
    lineHeight: 1,
    '@media (max-width:600px)': {
        fontSize: 'clamp(3.5rem, 10vw, 6.5rem)'
    }
});

const TextCard = styled(Box)({
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    padding: '25px',
    width: '100%',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%)',
        zIndex: -1,
        borderRadius: '16px'
    }
});

const SpinningLogo = styled('img')({
    animation: 'spin 8s linear infinite',
    '@keyframes spin': {
        '0%': {
            transform: 'rotate(0deg)',
        },
        '100%': {
            transform: 'rotate(360deg)',
        },
    },
    width: '70px',
    height: '70px',
    position: 'absolute',
    left: '15px',
    top: '10px',
    zIndex: 3,
});

export const HeroScreen = () => {
    const { t } = useTranslation();
    const isMobile = useMediaQuery('(max-width:600px)');
    const navigate = useNavigate();
    const productVideoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const videoContainerRef = useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const startProductVideo = async () => {
        if (!productVideoRef.current) return;

        try {
            productVideoRef.current.muted = false;
            await productVideoRef.current.play();
            setIsPlaying(true);
            setIsMuted(false);
        } catch (error) {
            productVideoRef.current.muted = true;
            await productVideoRef.current.play();
            setIsPlaying(true);
            setIsMuted(true);
        }
    };

    const toggleFullscreen = () => {
        if (!videoContainerRef.current) return;

        if (!document.fullscreenElement) {
            videoContainerRef.current.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
            startProductVideo();
        }, 9000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <LanguageSwitch />
            <SpinningLogo
                src={logoBZ}
                alt="Logo BZ"
                onClick={() => navigate('/dashboard/home')}
                style={{ cursor: 'pointer' }}
            />
            <Box
                id="section0"
                sx={{
                    width: '100%',
                    height: '100vh',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        position: 'absolute',
                        top: 0,
                        left: 0
                    }}
                >
                    <source src={backgroundVideo} type="video/mp4" />
                </video>

                <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    zIndex: 1
                }} />

                <Box sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2
                }}>
                    <Box sx={{
                        width: { xs: '90%', md: '45%' },
                        textAlign: 'center',
                        padding: '20px'
                    }}>
                        <TextCard>
                            <Typography variant="h2" component="h1" sx={{
                                mb: { xs: 2, md: 3 },
                                color: 'white'
                            }}>
                                <GradientText>BGenAI</GradientText>
                            </Typography>

                            <Typography variant="h5" sx={{ color: '#fff', mb: 2 }}>
                                {t('hero_subtitle')}
                            </Typography>

                            <Typography sx={{ color: '#fff', mb: 4, fontSize: '1.1rem', fontWeight: 400 }}>
                                {t('hero_description_part1')}
                                <span style={{ color: themePalette.SECONDARY }}>{t('no_code')}</span>
                                {t('hero_description_part2')}
                                <span style={{ color: themePalette.SECONDARY }}>{t('executes_processes')}</span>
                            </Typography>

                            <Box sx={{
                                display: 'flex',
                                flexDirection: isMobile ? 'column' : 'row',
                                justifyContent: 'center',
                                gap: 2
                            }}>
                                <GradientButton
                                    onClick={() => navigate('/dashboard/home')}
                                    variant="contained"
                                    size="large"
                                >
                                    {t('try_demo')}
                                </GradientButton>
                            </Box>
                        </TextCard>
                    </Box>
                </Box>
            </Box>

            {/* Sección de Video de Producto */}
            <Box sx={{
                width: '100%',
                minHeight: 'auto',
                background: 'linear-gradient(to bottom, #010101, #0c0c0c)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2rem 0'
            }}>
                <Box sx={{
                    width: '75%',
                    maxWidth: '1200px',
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                    backgroundColor: '#0a0a0a'
                }}>
                    <Box ref={videoContainerRef} sx={{
                        width: '100%',
                        height: 'auto',
                        aspectRatio: '16/9',
                        maxHeight: 'auto',
                        position: 'relative'
                    }}>
                        <video
                            ref={productVideoRef}
                            autoPlay
                            muted={isMuted}
                            loop
                            playsInline
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                display: 'block'
                            }}
                        >
                            <source src={productVideo} type="video/mp4" />
                        </video>

                        <Box sx={{
                            position: 'absolute',
                            right: 16,
                            bottom: 16,
                            display: 'flex',
                            gap: '8px',
                            backgroundColor: '#0a0a0a',
                            borderRadius: '24px',
                            padding: '8px',
                            backdropFilter: 'blur(4px)'
                        }}>
                            <IconButton
                                onClick={() => {
                                    if (productVideoRef.current) {
                                        isPlaying ? productVideoRef.current.pause() : productVideoRef.current.play();
                                        setIsPlaying(!isPlaying);
                                    }
                                }}
                                sx={{
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)'
                                    },
                                    width: 40,
                                    height: 40
                                }}
                            >
                                {isPlaying ? <Pause fontSize="small" /> : <PlayArrow fontSize="small" />}
                            </IconButton>
                            <IconButton
                                onClick={() => {
                                    if (productVideoRef.current) {
                                        productVideoRef.current.muted = !isMuted;
                                        setIsMuted(!isMuted);
                                    }
                                }}
                                sx={{
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)'
                                    },
                                    width: 40,
                                    height: 40
                                }}
                            >
                                {isMuted ? <VolumeOff fontSize="small" /> : <VolumeUp fontSize="small" />}
                            </IconButton>
                            <IconButton
                                onClick={toggleFullscreen}
                                sx={{
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)'
                                    },
                                    width: 40,
                                    height: 40
                                }}
                            >
                                {isFullscreen ? <FullscreenExit fontSize="small" /> : <Fullscreen fontSize="small" />}
                            </IconButton>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </>
    );
};
