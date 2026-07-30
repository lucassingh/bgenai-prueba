import { Box, Typography, useMediaQuery, IconButton, styled } from '@mui/material';
import InfiniteSlider from '../components/InfiniteSlider';
import { Footer } from '../components/Footer';
import { Theme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { useRef, useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useCustomTheme } from '../context/ThemeContext';

interface VideoData {
    title: string;
    url: string;
    videoId: string;
}

const videos: VideoData[] = [
    {
        title: 'Cómo la IA revoluciona tu CRM',
        url: 'https://www.youtube.com/watch?v=YVd5hpdSSkI',
        videoId: 'YVd5hpdSSkI'
    },
    {
        title: 'Cómo crear tu agente de IA en minutos',
        url: 'https://www.youtube.com/watch?v=vLOZykQWPbc',
        videoId: 'vLOZykQWPbc'
    },
    {
        title: 'Cómo promptear tu agente de IA',
        url: 'https://www.youtube.com/watch?v=nNUe1sOaUXY',
        videoId: 'nNUe1sOaUXY'
    },
    {
        title: 'Integrá Meta y CRM con agentes inteligentes',
        url: 'https://www.youtube.com/watch?v=4SE5BZWmLWQ',
        videoId: '4SE5BZWmLWQ'
    }
];

const SectionContainer = styled(Box)(({ theme }) => ({
    position: 'relative',
    padding: theme.spacing(0, 0, 10, 0),
    backgroundColor: 'transparent',
    overflow: 'hidden',
    [theme.breakpoints.down('md')]: {
        padding: theme.spacing(6, 0, 4, 0),
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(4, 0, 3, 0),
    },
}));

const SliderWrapper = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    padding: theme.spacing(0),
    margin: theme.spacing(0),
    '&::before': {
        content: '""',
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '80px',
        background: 'linear-gradient(to right, rgba(10, 10, 12, 0.9), transparent)',
        pointerEvents: 'none',
        zIndex: 15,
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '80px',
        background: 'linear-gradient(to left, rgba(10, 10, 12, 0.9), transparent)',
        pointerEvents: 'none',
        zIndex: 15,
    },
    [theme.breakpoints.down('sm')]: {
        '&::before, &::after': {
            width: '40px',
        },
    },
}));

const SliderContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    overflowX: 'auto',
    overflowY: 'hidden',
    scrollBehavior: 'smooth',
    gap: theme.spacing(2),
    padding: theme.spacing(0, 4),
    width: 'calc(100% + 8px)',
    marginLeft: '-4px',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
    '&::-webkit-scrollbar': {
        display: 'none',
    },
    '& > *:first-of-type': {
        marginLeft: '4%',
    },
    '& > *:last-of-type': {
        marginRight: '4%',
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(0, 2),
        gap: theme.spacing(1),
    },
}));

const VideoCard = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isDark',
})<{ isDark: boolean }>(({ theme, isDark }) => ({
    position: 'relative',
    minWidth: '500px',
    width: '500px',
    flexShrink: 0,
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    backgroundColor: isDark ? '#141414' : '#f0f0f0',
    boxShadow: isDark
        ? '0 4px 20px rgba(0, 0, 0, 0.5)'
        : '0 4px 20px rgba(0, 0, 0, 0.1)',
    '&:hover': {
        transform: 'translateY(-4px)',
        zIndex: 10,
        '& .play-button-overlay': {
            opacity: 1,
            backgroundColor: '#00e6aa',
            transform: 'translate(-50%, -50%) scale(1.1)',
        },
    },
    [theme.breakpoints.down('lg')]: {
        minWidth: '450px',
        width: '450px',
    },
    [theme.breakpoints.down('md')]: {
        minWidth: '400px',
        width: '400px',
    },
    [theme.breakpoints.down('sm')]: {
        minWidth: '320px',
        width: '320px',
        '&:hover': {
            transform: 'none',
        },
    },
}));

const ThumbnailContainer = styled(Box)(() => ({
    position: 'relative',
    width: '100%',
    paddingTop: '56.25%',
    backgroundColor: '#0a0a0c',
    overflow: 'hidden',
}));

const ThumbnailImage = styled('img')({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
    [`${VideoCard}:hover &`]: {
        transform: 'scale(1.05)',
    },
});

const PlayButtonOverlay = styled(Box)(() => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    opacity: 0.9,
    zIndex: 3,
    '&::before': {
        content: '""',
        width: 0,
        height: 0,
        borderLeft: '24px solid rgba(255, 255, 255, 0.95)',
        borderTop: '14px solid transparent',
        borderBottom: '14px solid transparent',
        marginLeft: '5px',
    },
    [`${VideoCard}:hover &`]: {
        opacity: 1,
        backgroundColor: '#00e6aa',
        transform: 'translate(-50%, -50%) scale(1.1)',
    },
}));

const VideoTitle = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isDark',
})<{ isDark: boolean }>(({ theme }) => ({
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing(2.5),
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#ffffff',
    background: 'linear-gradient(to top, rgba(10, 10, 12, 0.95), rgba(10, 10, 12, 0.8), transparent)',
    lineHeight: 1.3,
    textAlign: 'left',
    zIndex: 2,
    [theme.breakpoints.down('md')]: {
        fontSize: '1.1rem',
        padding: theme.spacing(2),
    },
    [theme.breakpoints.down('sm')]: {
        fontSize: '1rem',
        padding: theme.spacing(1.5),
    },
}));

const NavigationButtons = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: '-70px',
    right: theme.spacing(8),
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(1.5),
    zIndex: 25,
    pointerEvents: 'none',
    '& > *': {
        pointerEvents: 'auto',
    },
    [theme.breakpoints.down('lg')]: {
        right: theme.spacing(6),
    },
    [theme.breakpoints.down('md')]: {
        right: theme.spacing(4),
        top: theme.spacing(1.5),
    },
    [theme.breakpoints.down('sm')]: {
        display: 'none',
    },
}));

const NavButton = styled(IconButton, {
    shouldForwardProp: (prop) => prop !== 'isDark',
})<{ isDark: boolean }>(({ isDark }) => ({
    backgroundColor: isDark ? 'rgba(36, 36, 36, 0.95)' : 'rgba(255, 255, 255, 0.95)',
    color: isDark ? '#ffffff' : '#000000',
    width: '48px',
    height: '48px',
    backdropFilter: 'blur(10px)',
    border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)'}`,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    '& svg': {
        fontSize: '20px',
        fontWeight: 'bold',
    },
    '&:hover': {
        backgroundColor: isDark ? '#00e6aa' : '#00e6aa',
        color: '#ffffff',
        borderColor: isDark ? '#00e6aa' : '#00e6aa',
        transform: 'scale(1.05)',
        '& svg': {
            color: '#0a0a0c',
        },
    },
    '&:disabled': {
        opacity: 0.3,
        cursor: 'not-allowed',
        transform: 'none',
        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        boxShadow: 'none',
        '& svg': {
            color: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)',
        },
    },
}));

const SectionTitle = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isDark',
})<{ isDark: boolean }>(({ theme, isDark }) => ({
    fontSize: '2.75rem',
    fontWeight: 800,
    marginBottom: theme.spacing(1),
    color: isDark ? '#ffffff' : '#000000',
    paddingLeft: '4%',
    letterSpacing: '-0.5px',
    [theme.breakpoints.down('lg')]: {
        fontSize: '2.5rem',
    },
    [theme.breakpoints.down('md')]: {
        fontSize: '2rem',
        paddingLeft: theme.spacing(4),
        marginBottom: theme.spacing(0.5),
    },
    [theme.breakpoints.down('sm')]: {
        fontSize: '1.75rem',
        paddingLeft: theme.spacing(2),
        marginBottom: theme.spacing(0),
    },
}));

const SectionSubtitle = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isDark',
})<{ isDark: boolean }>(({ theme, isDark }) => ({
    fontSize: '1.1rem',
    fontWeight: 400,
    marginBottom: theme.spacing(4),
    color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
    paddingLeft: '4%',
    [theme.breakpoints.down('md')]: {
        fontSize: '1rem',
        paddingLeft: theme.spacing(4),
        marginBottom: theme.spacing(3),
    },
    [theme.breakpoints.down('sm')]: {
        fontSize: '0.9rem',
        paddingLeft: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
}));

const ThumbnailWithFallback = ({ videoId, title, alt }: { videoId: string; title: string; alt: string }) => {
    const [currentSrc, setCurrentSrc] = useState<string>('');
    const [hasError, setHasError] = useState(false);
    const [currentQualityIndex, setCurrentQualityIndex] = useState(0);

    const qualities = ['sddefault', 'hqdefault', 'mqdefault', 'default'];

    useEffect(() => {
        setCurrentSrc(`https://img.youtube.com/vi/${videoId}/${qualities[0]}.jpg`);
    }, [videoId]);

    const handleError = () => {
        const nextIndex = currentQualityIndex + 1;

        if (nextIndex < qualities.length) {
            setCurrentSrc(`https://img.youtube.com/vi/${videoId}/${qualities[nextIndex]}.jpg`);
            setCurrentQualityIndex(nextIndex);
        } else {
            setHasError(true);
            setCurrentSrc(`https://via.placeholder.com/1280x720/0a0a0c/00e6aa?text=${encodeURIComponent(title.substring(0, 30))}`);
        }
    };

    if (!currentSrc) {
        return (
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: '#0a0a0c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid rgba(0, 230, 170, 0.3)',
                    borderTopColor: '#00e6aa',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <ThumbnailImage
            src={currentSrc}
            alt={alt}
            onError={handleError}
            style={{
                objectFit: hasError ? 'contain' : 'cover',
                padding: hasError ? '20px' : '0',
                backgroundColor: hasError ? '#0a0a0c' : 'transparent'
            }}
        />
    );
};

export const FourthSectionScreen = () => {
    const { t } = useTranslation();
    const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
    const { theme: customTheme, isDark } = useCustomTheme();
    const sliderRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScrollability = () => {
        if (sliderRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    useEffect(() => {
        checkScrollability();
        const slider = sliderRef.current;
        if (slider) {
            slider.addEventListener('scroll', checkScrollability);
            window.addEventListener('resize', checkScrollability);
            return () => {
                slider.removeEventListener('scroll', checkScrollability);
                window.removeEventListener('resize', checkScrollability);
            };
        }
    }, []);

    const scrollLeft = () => {
        if (sliderRef.current) {
            const cardWidth = isMobile ? 320 : 500;
            sliderRef.current.scrollBy({
                left: -cardWidth,
                behavior: 'smooth',
            });
        }
    };

    const scrollRight = () => {
        if (sliderRef.current) {
            const cardWidth = isMobile ? 320 : 500;
            sliderRef.current.scrollBy({
                left: cardWidth,
                behavior: 'smooth',
            });
        }
    };

    const handleVideoClick = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <SectionContainer id="section4" sx={{ backgroundColor: customTheme.BACKGROUND }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center'}}>
                    <SectionTitle isDark={isDark}>
                        {t('fourth_section.title', 'Videos Tutoriales')}
                    </SectionTitle>

                    <SectionSubtitle isDark={isDark}>
                        {t('fourth_section.subtitle', 'Aprende con nuestros tutoriales paso a paso')}
                    </SectionSubtitle>
                </div>

                <SliderWrapper>
                    {!isMobile && (
                        <NavigationButtons>
                            <NavButton
                                isDark={isDark}
                                onClick={scrollLeft}
                                disabled={!canScrollLeft}
                                aria-label="Anterior"
                            >
                                <FaChevronLeft />
                            </NavButton>
                            <NavButton
                                isDark={isDark}
                                onClick={scrollRight}
                                disabled={!canScrollRight}
                                aria-label="Siguiente"
                            >
                                <FaChevronRight />
                            </NavButton>
                        </NavigationButtons>
                    )}

                    <SliderContainer ref={sliderRef}>
                        {videos.map((video, index) => (
                            <VideoCard
                                key={index}
                                isDark={isDark}
                                onClick={() => handleVideoClick(video.url)}
                                className="video-card"
                            >
                                <ThumbnailContainer>
                                    <ThumbnailWithFallback
                                        videoId={video.videoId}
                                        title={video.title}
                                        alt={video.title}
                                    />
                                    <PlayButtonOverlay className="play-button-overlay" />
                                </ThumbnailContainer>
                                <VideoTitle isDark={isDark}>
                                    {video.title}
                                </VideoTitle>
                            </VideoCard>
                        ))}
                        <Box sx={{ minWidth: '4%', flexShrink: 0 }} />
                    </SliderContainer>
                </SliderWrapper>
            </SectionContainer>

            <InfiniteSlider />
            <Footer />
            {!isMobile && (
                <Box
                    sx={{
                        backgroundColor: '#0a0a0c',
                        height: '80px',
                        padding: '10px',
                        display: 'flex',
                        justifyContent: 'right',
                        alignItems: 'center'
                    }}
                >
                    <Typography sx={{ color: '#fff', fontSize: '12px' }}>
                        {t('fourth_section.footer')}
                    </Typography>
                </Box>
            )}
        </>
    );
};
