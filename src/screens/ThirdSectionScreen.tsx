import { Box, Typography, styled, useMediaQuery, Theme } from '@mui/material';
import { LayoutContent } from '../components';
import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { PricingColumns } from '../components/PricingColumns';
const Spline = lazy(() => import('@splinetool/react-spline'));
import { CiCircleCheck } from "react-icons/ci";
import video from '../assets/landing/newLanding/videos/support.mp4'
import imgCert from '../assets/landing/newLanding/cert.jpg'
import { RevealFromLeft, RevealFromRight } from '../components/design/RevealAnimation';
import { InfiniteLogoSlider } from '../components/InfiniteLogoSlider';
import { useTranslation } from 'react-i18next';
import { BentoGridComponent } from '../components/BentoGridComponent';
import { ErrorBoundary } from '../components/ErrorBoundary';
interface BlobBackgroundProps {
    mouseposition?: { x: number; y: number };
    baseposition?: { top: string | number; left?: string | number; right?: string | number; bottom?: string | number };
    size?: { width: string; height: string };
    color: string;
}

const BlobBackground = styled(Box, {
    shouldForwardProp: (prop) => !['mouseposition', 'baseposition', 'size', 'color'].includes(prop as string),
})<BlobBackgroundProps>(({ theme, mouseposition, baseposition, size, color }) => ({
    position: 'absolute',
    filter: 'blur(40px)',
    opacity: 0.7,
    zIndex: -1,
    borderRadius: '50%',
    background: color,
    width: size?.width || '400px',
    height: size?.height || '400px',
    top: baseposition?.top || '50%',
    left: baseposition?.left,
    right: baseposition?.right,
    bottom: baseposition?.bottom,
    transform: mouseposition
        ? `translate(${mouseposition.x * 0.05}px, ${mouseposition.y * 0.05}px)`
        : 'translate(0, 0)',
    transition: 'transform 0.1s ease-out',
    [theme.breakpoints.down('md')]: {
        width: `calc(${size?.width || '400px'} * 0.7)`,
        height: `calc(${size?.height || '400px'} * 0.7)`,
        filter: 'blur(30px)',
    },
    [theme.breakpoints.down('sm')]: {
        width: `calc(${size?.width || '400px'} * 0.5)`,
        height: `calc(${size?.height || '400px'} * 0.5)`,
        filter: 'blur(20px)',
        left: baseposition?.left?.toString().includes('-') ? '10px' : baseposition?.left,
        right: baseposition?.right?.toString().includes('-') ? '10px' : baseposition?.right,
    },
}));

const GlassCard = styled(Box)(({ theme }) => ({
    width: '100%',
    maxWidth: '1200px',
    borderRadius: '24px',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.36)',
    padding: theme.spacing(6),
    position: 'relative',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 12px 40px 0 rgba(0, 0, 0, 0.5)',
    },
    [theme.breakpoints.down('md')]: {
        padding: theme.spacing(4),
        borderRadius: '16px',
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(3),
        '&:hover': {
            transform: 'none',
        },
    },
}));

const SliderContainer = styled(Box)(({ theme }) => ({
    height: '80px',
    position: 'relative',
    overflow: 'hidden',
    margin: theme.spacing(4, 0),
    [theme.breakpoints.down('md')]: {
        height: '60px',
        margin: theme.spacing(3, 0),
    },
}));

const SliderItem = styled(Typography)(({ theme }) => ({
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    fontSize: '2.5rem',
    fontWeight: 700,
    color: '#B2F326',
    transition: 'all 0.5s cubic-bezier(0.45, 0, 0.55, 1)',
    [theme.breakpoints.down('md')]: {
        fontSize: '2rem',
    },
    [theme.breakpoints.down('sm')]: {
        fontSize: '1.5rem',
    },
}));


export const ThirdSectionScreen = () => {
    const { t } = useTranslation();
    const bizit_points = t('third_section.bizit_points', { returnObjects: true }) as string[];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [mousePosition, setMousePosition] = useState<{ x: number, y: number } | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));

    const plans = [
        t('third_section.drive'),
        t('third_section.foundation'),
        t('third_section.evolution'),
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % plans.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (cardRef.current && !isMobile) {
            const rect = cardRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            setMousePosition({ x, y });
        }
    };

    const handleMouseLeave = () => {
        if (!isMobile) {
            setMousePosition(null);
        }
    };

    const getItemPosition = (index: number) => {
        if (index === currentIndex) return { top: '50%', transform: 'translateY(-50%)', opacity: 1 };
        if (index === (currentIndex + 1) % plans.length)
            return { top: '100%', transform: 'translateY(0)', opacity: 0 };
        return { top: '0%', transform: 'translateY(-100%)', opacity: 0 };
    };

    return (
        <>
            <LayoutContent
                id="section3"
                layoutType="full"
                backgroundColor="#0a0a0c"
                height="100vh"
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        px: { xs: 2, md: 0 },
                        position: 'relative',
                        overflowX: 'hidden',
                        width: '100%',
                    }}
                >
                    <GlassCard
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <BlobBackground
                            mouseposition={mousePosition ?? undefined}
                            baseposition={isMobile ? { top: '20%', left: '10px' } : { top: '300px', left: '-100px' }}
                            size={isMobile ? { width: '300px', height: '300px' } : { width: '600px', height: '600px' }}
                            color="radial-gradient(circle, #B2F326 0%, rgba(178, 243, 38, 0) 70%)"
                        />

                        <BlobBackground
                            mouseposition={mousePosition ?? undefined}
                            baseposition={isMobile ? { top: 'auto', bottom: '10%', right: '10px' } : { top: 'auto', bottom: '150px', right: '-100px' }}
                            size={isMobile ? { width: '200px', height: '200px' } : { width: '400px', height: '400px' }}
                            color="radial-gradient(circle, #0AB6BC 0%, rgba(10, 182, 188, 0) 70%)"
                        />

                        <BlobBackground
                            mouseposition={mousePosition ?? undefined}
                            baseposition={isMobile ? { top: '50%', right: '20px' } : { top: '50%', right: '50px' }}
                            size={isMobile ? { width: '150px', height: '250px' } : { width: '250px', height: '400px' }}
                            color="radial-gradient(ellipse at center, rgba(178, 243, 38, 0.6) 0%, rgba(178, 243, 38, 0) 70%)"
                        />

                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                fontSize: { xs: '2.5rem', md: '4rem' },
                                fontWeight: 800,
                                color: '#fff',
                                textAlign: 'center',
                                mb: { xs: 2, md: 4 },
                                background: 'linear-gradient(90deg, #B2F326, #0AB6BC)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                position: 'relative',
                                zIndex: 1,
                            }}
                        >
                            {t('third_section.title')}
                        </Typography>

                        <SliderContainer>
                            {plans.map((plan, index) => (
                                <SliderItem
                                    key={index}
                                    sx={{
                                        ...getItemPosition(index),
                                        zIndex: index === currentIndex ? 1 : 0,
                                    }}
                                >
                                    {plan}
                                </SliderItem>
                            ))}
                        </SliderContainer>

                        <Typography
                            sx={{
                                color: 'rgba(255, 255, 255, 0.8)',
                                textAlign: 'center',
                                fontSize: { xs: '1rem', md: '1.2rem' },
                                maxWidth: '800px',
                                mx: 'auto',
                                lineHeight: 1.6,
                                position: 'relative',
                                zIndex: 1,
                            }}
                        >
                            {t('third_section.description')}
                        </Typography>
                    </GlassCard>
                </Box>
            </LayoutContent>

            <LayoutContent height='auto'>
                <Typography
                    variant="h2"
                    component="h2"
                    sx={{
                        color: '#fff',
                        textAlign: 'center',
                        mb: 6,
                        fontSize: isMobile ? '2rem' : '2.5rem',
                        fontWeight: 700
                    }}
                >
                    Funciones que transforman tu empresa
                </Typography>
                <BentoGridComponent />
            </LayoutContent>

            <LayoutContent
                layoutType="full"
                backgroundColor="#0a0a0c"
                height="auto"
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <div id="pricing-section" style={{ width: '100%' }}>
                    <PricingColumns />
                </div>
            </LayoutContent>

            <LayoutContent
                layoutType="full"
                backgroundColor="#0a0a0c"
                height={'auto'}
            >
                <Box sx={{
                    maxWidth: 1200,
                    margin: '0 auto',
                    width: '100%'
                }}>
                    <Typography
                        variant="h2"
                        component="h2"
                        sx={{
                            color: '#fff',
                            textAlign: 'center',
                            mb: 6,
                            fontSize: isMobile ? '2rem' : '2.5rem',
                            fontWeight: 700
                        }}
                    >
                        {t('third_section.trust')}
                    </Typography>
                    <Box sx={{
                        width: '100%',
                        maxWidth: '1000px',
                        height: isMobile ? 'auto' : '1000px',
                        margin: '0 auto',
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        gap: '20px',
                        mb: 6
                    }}>
                        <RevealFromLeft>
                            <Box sx={{
                                width: isMobile ? '100%' : '500px',
                                height: isMobile ? '500px' : '1000px',
                                backgroundColor: '#fff',
                                borderRadius: '15px',
                                p: 4,
                                display: 'flex',
                                flexDirection: 'column',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                            }}>
                                <Box
                                    sx={{
                                        width: '100%',
                                        mb: 4,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        flex: 1
                                    }}
                                    onClick={() => window.open('https://www.bizitglobal.com/', '_blank', 'noopener,noreferrer')}
                                >
                                    <Typography variant="h4" component="h3" sx={{
                                        color: '#eb7d00',
                                        mb: 3,
                                        fontWeight: 700,
                                        fontSize: isMobile ? '1.5rem' : '1.9rem'
                                    }}>
                                        {t('third_section.bizit_title')}
                                    </Typography>

                                    <Typography variant="body1" sx={{
                                        color: '#0a0a0c',
                                        mb: 3,
                                        fontSize: isMobile ? '1rem' : '1.1rem',
                                        lineHeight: 1.6
                                    }}>
                                        {t('third_section.bizit_description')}
                                    </Typography>

                                    <Box component="ul" sx={{
                                        pl: 0,
                                        color: '#0a0a0c',
                                        listStyle: 'none'
                                    }}>
                                        {bizit_points.map((item, index) => (
                                            <Box
                                                key={index}
                                                component="li"
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    mb: 2,
                                                    fontSize: isMobile ? '1rem' : '1.1rem',
                                                    lineHeight: 1.6
                                                }}
                                            >
                                                <CiCircleCheck
                                                    style={{
                                                        color: '#0a0a0c',
                                                        fontSize: '1.5rem',
                                                        marginRight: '0.5rem',
                                                        flexShrink: 0,
                                                        marginTop: '0.2rem'
                                                    }}
                                                />
                                                {item}
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                                {
                                    !isMobile && <Box sx={{
                                        width: '100%',
                                        position: 'relative',
                                        borderRadius: '10px',
                                        overflow: 'hidden'
                                    }}>
                                        <Box
                                            sx={{ backgroundColor: '#0a0a0c' }}
                                        >
                                            <ErrorBoundary>
                                                <Suspense fallback={null}>
                                                    <Spline scene="https://prod.spline.design/AjCJ27dIOaowPx9i/scene.splinecode" />
                                                </Suspense>
                                            </ErrorBoundary>
                                        </Box>
                                    </Box>
                                }
                            </Box>
                        </RevealFromLeft>


                        {!isMobile ? (
                            <RevealFromRight>
                                <Box sx={{
                                    width: '500px',
                                    height: '1000px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px'
                                }}>
                                    <Box
                                        sx={{
                                            width: '500px',
                                            height: '500px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '20px'
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: isMobile ? 'auto' : '500px',
                                                backgroundColor: '#fff',
                                                borderRadius: '15px',
                                                p: 4,
                                                position: 'relative',
                                                overflow: 'visible',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            {!isMobile && (
                                                <Box
                                                    component="video"
                                                    src={video}
                                                    autoPlay
                                                    loop
                                                    muted
                                                    playsInline
                                                    sx={{
                                                        position: 'absolute',
                                                        top: -80,
                                                        right: -70,
                                                        width: '180px',
                                                        height: '260px',
                                                        borderRadius: '10px',
                                                        objectFit: 'cover',
                                                        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)'
                                                    }}
                                                />
                                            )}

                                            <Typography
                                                variant="h4"
                                                component="h3"
                                                sx={{ color: '#662d91', mb: 2, fontWeight: 700 }}
                                            >
                                                {t('third_section.support_title')}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    color: '#0a0a0c',
                                                    fontSize: isMobile ? '1rem' : '1.1rem',
                                                    lineHeight: 1.6
                                                }}
                                            >
                                                {t('third_section.support_description')}
                                            </Typography>
                                            <Typography variant="body1" sx={{ color: '#0a0a0c', mt: 2 }}>
                                                {t('third_section.support_detail')}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Box sx={{
                                        width: '100%',
                                        height: '500px',
                                        backgroundColor: '#ffffff',
                                        borderRadius: '15px',
                                        p: 4,
                                        position: 'relative',
                                        overflow: 'visible',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center'
                                    }}>
                                        <Box sx={{
                                            position: 'absolute',
                                            top: 30,
                                            right: -60,
                                            width: '300px',
                                            height: '200px',
                                            borderRadius: '10px',
                                            overflow: 'hidden',
                                            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                                            border: '2px solid #ffffff',
                                            zIndex: 2
                                        }}>
                                            <Box
                                                component="img"
                                                src={imgCert}
                                                alt="Certificaciones"
                                                sx={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    objectPosition: 'center'
                                                }}
                                            />
                                        </Box>

                                        <Typography variant="h4" component="h3" sx={{
                                            color: '#ee295e',
                                            mb: 2,
                                            fontWeight: 700,
                                            mt: 16
                                        }}>
                                            {t('third_section.certifications')}
                                        </Typography>
                                        <Typography variant="body1" sx={{
                                            color: '#0a0a0c',
                                            fontSize: isMobile ? '1rem' : '1.1rem',
                                            lineHeight: 1.6
                                        }}>
                                            {t('third_section.certifications_description')}
                                        </Typography>
                                    </Box>
                                </Box>
                            </RevealFromRight>

                        ) : (
                            <>
                                <Box sx={{
                                    width: '100%',
                                    height: '500px',
                                    backgroundColor: '#fff',
                                    borderRadius: '15px',
                                    p: 4,
                                    position: 'relative',
                                    overflow: 'visible',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    mb: 3
                                }}>
                                    <Typography
                                        variant="h4"
                                        component="h3"
                                        sx={{ color: '#662d91', mb: 2, fontWeight: 700 }}
                                    >
                                        {t('third_section.support_title')}
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: '#0a0a0c',
                                            fontSize: isMobile ? '1rem' : '1.1rem',
                                            lineHeight: 1.6
                                        }}
                                    >
                                        {t('third_section.support_description')}
                                    </Typography>
                                    <Typography variant="body1" sx={{ color: '#0a0a0c', mt: 2 }}>
                                        {t('third_section.support_detail')}
                                    </Typography>
                                </Box>
                                <Box sx={{
                                    width: '100%',
                                    height: '500px',
                                    backgroundColor: '#fff',
                                    borderRadius: '15px',
                                    marginTop: 0,
                                    p: 4,
                                    position: 'relative',
                                    overflow: 'visible',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center'
                                }}>
                                    <Typography variant="h4" component="h3" sx={{
                                        color: '#ee295e',
                                        mb: 2,
                                        fontWeight: 700,
                                        mt: 0
                                    }}>
                                        {t('third_section.certifications')}
                                    </Typography>
                                    <Typography variant="body1" sx={{
                                        color: '#0a0a0c',
                                        fontSize: isMobile ? '1rem' : '1.1rem',
                                        lineHeight: 1.6
                                    }}>
                                        {t('third_section.certifications_description')}
                                    </Typography>
                                </Box>
                            </>
                        )}
                    </Box>
                </Box>
            </LayoutContent>

            <LayoutContent
                layoutType="full"
                backgroundColor="#0a0a0c"
                height="auto"
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <Typography
                    variant="h2"
                    component="h2"
                    sx={{
                        color: '#ffffff',
                        textAlign: 'center',
                        mb: 6,
                        fontSize: isMobile ? '2rem' : '2.5rem',
                        fontWeight: 700
                    }}
                >
                    {t('third_section.trusted_by')}
                </Typography>
                <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 } }}>
                    <InfiniteLogoSlider speed={100} direction="left" />
                </Box>
                <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 } }}>
                    <InfiniteLogoSlider speed={100} direction="right" />
                </Box>
            </LayoutContent>
        </>
    );
};
