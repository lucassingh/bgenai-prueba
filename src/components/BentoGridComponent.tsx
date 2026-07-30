import {
    useTheme,
    useMediaQuery,
    Box,
    Typography,
    Grid,
    styled,
    keyframes
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from "react-i18next";

import {
    Lightbulb as LightbulbIcon,
    Chat as ChatIcon,
    CalendarToday as CalendarIcon,
    Email as EmailIcon,
    IntegrationInstructions as IntegrationIcon,
    ShoppingCart as ShoppingCartIcon,
    Lock as LockIcon,
    Search as SearchIcon,
    Analytics as AnalyticsIcon,
    BrandingWatermark as BrandingIcon
} from '@mui/icons-material';

interface FeatureCard {
    id: number;
    title: string;
    description: string;
    icon: JSX.Element;
}

// Animaciones
const floatAnimation = keyframes`
    0% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
    100% { transform: translateY(0px); }
`;

const pulseAnimation = keyframes`
    0% { opacity: 0.6; }
    50% { opacity: 1; }
    100% { opacity: 0.6; }
`;

export const BentoGridComponent = () => {
    const theme = useTheme();
    const { t } = useTranslation();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    const getRandomColor = (index: number) => {
        return COLORS[index % COLORS.length];
    };

    const FEATURES: FeatureCard[] = [
        {
            id: 1,
            title: t("features.1.title"),
            description: t("features.1.description"),
            icon: <LightbulbIcon fontSize="large" />
        },
        {
            id: 2,
            title: t("features.2.title"),
            description: t("features.2.description"),
            icon: <ChatIcon fontSize="large" />
        },
        {
            id: 3,
            title: t("features.3.title"),
            description: t("features.3.description"),
            icon: <CalendarIcon fontSize="large" />
        },
        {
            id: 4,
            title: t("features.4.title"),
            description: t("features.4.description"),
            icon: <EmailIcon fontSize="large" />
        },
        {
            id: 5,
            title: t("features.5.title"),
            description: t("features.5.description"),
            icon: <IntegrationIcon fontSize="large" />
        },
        {
            id: 6,
            title: t("features.6.title"),
            description: t("features.6.description"),
            icon: <ShoppingCartIcon fontSize="large" />
        },
        {
            id: 7,
            title: t("features.7.title"),
            description: t("features.7.description"),
            icon: <LockIcon fontSize="large" />
        },
        {
            id: 8,
            title: t("features.8.title"),
            description: t("features.8.description"),
            icon: <SearchIcon fontSize="large" />
        },
        {
            id: 9,
            title: t("features.9.title"),
            description: t("features.9.description"),
            icon: <AnalyticsIcon fontSize="large" />
        },
        {
            id: 10,
            title: t("features.10.title"),
            description: t("features.10.description"),
            icon: <BrandingIcon fontSize="large" />
        }
    ];

    const COLORS = ['#0ab6bc', '#b2f326', '#dadada'];

    const FeatureCard = styled(Box)(({ theme }) => ({
        borderRadius: '16px',
        padding: theme.spacing(3),
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        '&:hover': {
            transform: 'translateY(-4px) scale(1.02)',
            boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)',
            '&::before': {
                opacity: 0.1
            },
            '& .feature-icon': {
                animation: `${floatAnimation} 2s ease-in-out infinite`,
                transform: 'scale(1.1)'
            }
        },
        '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 100%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            zIndex: 1
        }
    }));

    const FeatureIconWrapper = styled(Box)(({ theme }) => ({
        marginBottom: theme.spacing(2),
        transition: 'all 0.3s ease',
        animation: `${pulseAnimation} 3s ease-in-out infinite`,
        '& svg': {
            fontSize: '2.5rem'
        }
    }));

    const FloatingDots = styled(Box)({
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        overflow: 'hidden',
        '&::before, &::after': {
            content: '""',
            position: 'absolute',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.3)',
            animation: `${floatAnimation} 8s ease-in-out infinite alternate`
        },
        '&::before': {
            width: '60px',
            height: '60px',
            top: '20%',
            right: '-20px',
            animationDelay: '0.5s'
        },
        '&::after': {
            width: '40px',
            height: '40px',
            bottom: '15%',
            left: '-15px',
            animationDelay: '1s'
        }
    });

    return (
        <Box sx={{ margin: '0 auto', padding: isMobile ? 2 : 0 }}>
            {!isMobile ? (
                <>
                    {/* First row: 6-6 */}
                    <Grid container spacing={3} sx={{ mb: 3 }}>
                        {FEATURES.slice(0, 2).map((feature, index) => (
                            <Grid item xs={12} md={6} key={feature.id}>
                                <FeatureCard
                                    sx={{
                                        backgroundColor: getRandomColor(index),
                                        transform: hoveredCard === feature.id ? 'translateY(-4px) scale(1.02)' : 'none'
                                    }}
                                    onMouseEnter={() => setHoveredCard(feature.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <FloatingDots />
                                    <Box position="relative" zIndex={2}>
                                        <FeatureIconWrapper className="feature-icon" sx={{ color: '#0c0c0c' }}>
                                            {feature.icon}
                                        </FeatureIconWrapper>
                                        <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#0c0c0c', fontWeight: 700 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#0c0c0c', opacity: 0.9 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </FeatureCard>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Second row: 4-4-4 */}
                    <Grid container spacing={3} sx={{ mb: 3 }}>
                        {FEATURES.slice(2, 5).map((feature, index) => (
                            <Grid item xs={12} md={4} key={feature.id}>
                                <FeatureCard
                                    sx={{
                                        backgroundColor: getRandomColor(index + 2),
                                        transform: hoveredCard === feature.id ? 'translateY(-4px) scale(1.02)' : 'none'
                                    }}
                                    onMouseEnter={() => setHoveredCard(feature.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <FloatingDots />
                                    <Box position="relative" zIndex={2}>
                                        <FeatureIconWrapper className="feature-icon" sx={{ color: '#0c0c0c' }}>
                                            {feature.icon}
                                        </FeatureIconWrapper>
                                        <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#0c0c0c', fontWeight: 700 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#0c0c0c', opacity: 0.9 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </FeatureCard>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Third row: 6-6 */}
                    <Grid container spacing={3} sx={{ mb: 3 }}>
                        {FEATURES.slice(5, 7).map((feature, index) => (
                            <Grid item xs={12} md={6} key={feature.id}>
                                <FeatureCard
                                    sx={{
                                        backgroundColor: getRandomColor(index + 5),
                                        transform: hoveredCard === feature.id ? 'translateY(-4px) scale(1.02)' : 'none'
                                    }}
                                    onMouseEnter={() => setHoveredCard(feature.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <FloatingDots />
                                    <Box position="relative" zIndex={2}>
                                        <FeatureIconWrapper className="feature-icon" sx={{ color: '#0c0c0c' }}>
                                            {feature.icon}
                                        </FeatureIconWrapper>
                                        <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#0c0c0c', fontWeight: 700 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#0c0c0c', opacity: 0.9 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </FeatureCard>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Fourth row: 4-4-4 */}
                    <Grid container spacing={3}>
                        {FEATURES.slice(7, 10).map((feature, index) => (
                            <Grid item xs={12} md={4} key={feature.id}>
                                <FeatureCard
                                    sx={{
                                        backgroundColor: getRandomColor(index + 7),
                                        transform: hoveredCard === feature.id ? 'translateY(-4px) scale(1.02)' : 'none'
                                    }}
                                    onMouseEnter={() => setHoveredCard(feature.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <FloatingDots />
                                    <Box position="relative" zIndex={2}>
                                        <FeatureIconWrapper className="feature-icon" sx={{ color: '#0c0c0c' }}>
                                            {feature.icon}
                                        </FeatureIconWrapper>
                                        <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#0c0c0c', fontWeight: 700 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#0c0c0c', opacity: 0.9 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </FeatureCard>
                            </Grid>
                        ))}
                    </Grid>
                </>
            ) : (
                // Mobile layout (all cards full width)
                <Grid container spacing={2}>
                    {FEATURES.map((feature, index) => (
                        <Grid item xs={12} key={feature.id}>
                            <FeatureCard sx={{ backgroundColor: getRandomColor(index) }}>
                                <Box display="flex" alignItems="center" mb={2}>
                                    <FeatureIconWrapper sx={{ color: '#0c0c0c', mr: 2 }}>
                                        {feature.icon}
                                    </FeatureIconWrapper>
                                    <Typography variant="h6" component="h3" sx={{ color: '#0c0c0c', fontWeight: 700 }}>
                                        {feature.title}
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{ color: '#0c0c0c', opacity: 0.9 }}>
                                    {feature.description}
                                </Typography>
                            </FeatureCard>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
};
