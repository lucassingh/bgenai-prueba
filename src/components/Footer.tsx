import { useRef } from 'react';
import { Box, Typography, TextField, Button, Grid, useMediaQuery, useTheme } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import video from '../assets/landing/newLanding/videos/launch.mp4';
import { useTranslation } from "react-i18next";

export const Footer = () => {
    const footerRef = useRef(null);
    const { t } = useTranslation();
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"]
    });

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const width = useTransform(scrollYProgress, [0, 1], ["80%", "100%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

    return (
        <Box
            id='footer-section'
            ref={footerRef}
            sx={{
                width: '100%',
                height: '100vh',
                backgroundColor: '#0a0a0c',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative'
            }}
        >
            <motion.div
                style={{
                    width,
                    opacity,
                    height: '80%',
                    position: 'absolute',
                    bottom: '0',
                    padding: '20px',
                    background: 'linear-gradient(to bottom, #0AB6BC, #0a0a0c)',
                    borderTopLeftRadius: '30px',
                    borderTopRightRadius: '30px'
                }}
            >
                <Grid container sx={{ height: '100%' }}>
                    <Grid item xs={12} md={6} sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: isMobile ? 'flex-start' : 'center',
                        alignItems: 'flex-start',
                        height: '100%',
                        paddingLeft: { xs: '20px', md: '40px' },
                        paddingTop: { xs: '40px', md: '0' }
                    }}>
                        <Box sx={{
                            width: '100%',
                            maxWidth: '700px',
                            margin: '0 auto'
                        }}>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: '4rem', md: '8rem' },
                                    fontWeight: 'bold',
                                    background: '#0a0a0c',
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    color: 'transparent',
                                    mb: 1,
                                    lineHeight: '0.9'
                                }}
                            >
                                BGenAI
                            </Typography>

                            <Typography
                                sx={{
                                    color: '#0a0a0c',
                                    mb: 4,
                                    fontWeight: 'medium',
                                    fontSize: '18px'
                                }}
                            >
                                Automatiza tus procesos con IA
                            </Typography>


                            <Grid container spacing={4}>
                                <Grid item xs={12} sm={6}>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: '#0a0a0c',
                                            mb: 1,
                                            fontWeight: 'medium'
                                        }}
                                    >
                                        {t("footer.linksTitle")}
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        <Typography
                                            component="a"
                                            href="#section0"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.home")}
                                        </Typography>
                                        <Typography
                                            component="a"
                                            href="#section1"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.about")}
                                        </Typography>
                                        <Typography
                                            component="a"
                                            href="#section2"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.users")}
                                        </Typography>
                                        <Typography
                                            component="a"
                                            href="#section3"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.services")}
                                        </Typography>
                                        <Typography
                                            component="a"
                                            href="#section4"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.contact")}
                                        </Typography>
                                    </Box>
                                </Grid>

                                {!isMobile ? (
                                    <Grid item xs={6}>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 5 }}>
                                            <Typography
                                                component="a"
                                                href="https://bizitglobal.com"
                                                target="_blank"
                                                sx={{
                                                    color: '#0a0a0c',
                                                    cursor: 'pointer',
                                                    textDecoration: 'none',
                                                    '&:hover': { color: '#B2F326' }
                                                }}
                                            >
                                                {t("footer.bizit")}
                                            </Typography>
                                            <Typography
                                                component="a"
                                                onClick={() => window.open(`${window.location.origin}/terms`, '_blank', 'noopener,noreferrer')}
                                                sx={{
                                                    color: '#0a0a0c',
                                                    textDecoration: 'none',
                                                    cursor: 'pointer',
                                                    '&:hover': { color: '#B2F326' }
                                                }}
                                            >
                                                {t("footer.terms")}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                                            <Box
                                                component="a"
                                                href="https://www.linkedin.com/company/bizitglobal/"
                                                target="_blank"
                                                sx={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#0a0a0c',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    color: '#ffffff',
                                                    '&:hover': {
                                                        color: '#B2F326',
                                                        backgroundColor: '#0a0a0c'
                                                    }
                                                }}
                                            >
                                                <FaLinkedinIn />
                                            </Box>
                                            <Box
                                                component="a"
                                                href="https://www.instagram.com/bgenai.io/"
                                                target="_blank"
                                                sx={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#0a0a0c',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    color: '#ffffff',
                                                    '&:hover': {
                                                        color: '#B2F326',
                                                        backgroundColor: '#0a0a0c'
                                                    }
                                                }}
                                            >
                                                <FaInstagram />
                                            </Box>
                                        </Box>

                                        <Box sx={{ mt: 4 }}>
                                            <Typography
                                                variant="caption"
                                                sx={{
                                                    color: '#fff',
                                                    lineHeight: 2.66,
                                                    mb: 2,
                                                    fontWeight: 'medium'
                                                }}
                                            >
                                                {t("footer.newsletter")}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                <TextField
                                                    placeholder="Tu email"
                                                    variant="outlined"
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                                        borderRadius: '4px',
                                                        '& .MuiOutlinedInput-root': {
                                                            '& fieldset': {
                                                                borderColor: 'none',
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#B2F326',
                                                            },
                                                        },
                                                    }}
                                                />
                                                <Button
                                                    variant="contained"
                                                    sx={{
                                                        backgroundColor: '#b2f326',
                                                        color: '#0a0a0c',
                                                        height: '40px',
                                                        '&:hover': {
                                                            backgroundColor: '#B2F326',
                                                            color: '#0a0a0c'
                                                        }
                                                    }}
                                                >
                                                    Enviar
                                                </Button>
                                            </Box>
                                        </Box>
                                    </Grid>
                                ) : null}
                            </Grid>
                            {isMobile && (
                                <Box sx={{ mt: 4 }}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                                        <Typography
                                            component="a"
                                            href="https://bizitglobal.com"
                                            target="_blank"
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            Bizit Global
                                        </Typography>
                                        <Typography
                                            component="a"
                                            onClick={() => window.open(`${window.location.origin}/terms`, '_blank', 'noopener,noreferrer')}
                                            sx={{
                                                color: '#0a0a0c',
                                                textDecoration: 'none',
                                                '&:hover': { color: '#B2F326' }
                                            }}
                                        >
                                            {t("footer.terms")}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                                        <Box
                                            component="a"
                                            href="https://www.linkedin.com/company/bizitglobal/"
                                            target="_blank"
                                            sx={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '50%',
                                                backgroundColor: '#0a0a0c',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                color: '#ffffff',
                                                '&:hover': {
                                                    color: '#B2F326',
                                                    backgroundColor: '#0a0a0c'
                                                }
                                            }}
                                        >
                                            <FaLinkedinIn />
                                        </Box>
                                        <Box
                                            component="a"
                                            href="https://www.instagram.com/bgenai.io/"
                                            target="_blank"
                                            sx={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '50%',
                                                backgroundColor: '#0a0a0c',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                color: '#ffffff',
                                                '&:hover': {
                                                    color: '#B2F326',
                                                    backgroundColor: '#0a0a0c'
                                                }
                                            }}
                                        >
                                            <FaInstagram />
                                        </Box>
                                    </Box>
                                    <Box sx={{ mt: 4 }}>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: '#ffffff',
                                                mb: 1,
                                                fontWeight: 'medium'
                                            }}
                                        >
                                            {t("footer.newsletter")}
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            <TextField
                                                placeholder="Tu email"
                                                variant="outlined"
                                                size="small"
                                                sx={{
                                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                                    borderRadius: '4px',
                                                    '& .MuiOutlinedInput-root': {
                                                        '& fieldset': {
                                                            borderColor: 'none',
                                                        },
                                                        '&:hover fieldset': {
                                                            borderColor: '#B2F326',
                                                        },
                                                    },
                                                }}
                                            />
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    backgroundColor: '#B2F326',
                                                    color: '#0a0a0c',
                                                    '&:hover': {
                                                        backgroundColor: '#B2F326',
                                                        color: '#0a0a0c'
                                                    }
                                                }}
                                            >
                                                Enviar
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    </Grid>

                    {!isMobile && (
                        <Grid item xs={12} md={6} sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '100%'
                        }}>
                            <Box
                                component="video"
                                autoPlay
                                loop
                                muted
                                playsInline
                                src={video}
                                sx={{
                                    width: '80%',
                                    maxWidth: '400px',
                                    height: '80%',
                                    maxHeight: '500px',
                                    borderRadius: '10px',
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                                    objectFit: 'cover'
                                }}
                            />
                        </Grid>
                    )}
                </Grid>
            </motion.div>
        </Box>
    );
};
