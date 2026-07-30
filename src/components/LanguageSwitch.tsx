import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, Typography, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { languages } from '../mockData/countryData';

const LanguageSwitch = () => {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const theme = useTheme();

    useEffect(() => {
        const currentLangIndex = languages.findIndex(lang =>
            lang.code === (currentLanguage.startsWith('es') ? 'es' : 'en')
        );
        setActiveIndex(currentLangIndex >= 0 ? currentLangIndex : 0);
    }, [currentLanguage]);

    const handleLanguageChange = (selectedLanguage: string, index: number) => {
        setActiveIndex(index);
        setIsOpen(false);
        i18n.changeLanguage(selectedLanguage);
        localStorage.setItem('langKey', selectedLanguage);
    };

    return (
        <Box sx={{
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            right: '25px',
            top: '25px',
            zIndex: 10000,
            gap: '15px'
        }}>
            {/* Selector de idioma */}
            <Box sx={{ position: 'relative' }}>
                {/* Botón principal */}
                <Box
                    onClick={() => setIsOpen(!isOpen)}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        border: `1px solid ${theme.palette.primary.main}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        color: theme.palette.primary.main,
                        '&:hover': {
                            backgroundColor: theme.palette.primary.main,
                            color: '#0c0c0c',
                            '& .dropdown-arrow': {
                                borderTopColor: '#0c0c0c'
                            }
                        }
                    }}
                >
                    <Typography component="span" sx={{ fontSize: '16px', lineHeight: 1 }}>
                        {languages[activeIndex].flag}
                    </Typography>
                    <Typography sx={{
                        fontSize: '0.875rem',
                        fontWeight: 500
                    }}>
                        {languages[activeIndex].name}
                    </Typography>
                    <Box
                        className="dropdown-arrow"
                        sx={{
                            width: 0,
                            height: 0,
                            borderLeft: '4px solid transparent',
                            borderRight: '4px solid transparent',
                            borderTop: `4px solid ${theme.palette.primary.main}`,
                            transition: 'all 0.2s ease'
                        }}
                    />
                </Box>

                {/* Menú desplegable */}
                {isOpen && (
                    <Box sx={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        left: 0,
                        minWidth: '120px',
                        backgroundColor: 'background.paper',
                        borderRadius: '4px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        overflow: 'hidden',
                        zIndex: 10,
                        animation: 'fadeIn 0.2s ease-out',
                        '@keyframes fadeIn': {
                            from: { opacity: 0, transform: 'translateY(-8px)' },
                            to: { opacity: 1, transform: 'translateY(0)' }
                        }
                    }}>
                        {languages.map((language, index) => (
                            <Box
                                key={language.code}
                                onClick={() => handleLanguageChange(language.code, index)}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '8px 12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: activeIndex === index
                                        ? 'rgba(0, 230, 170, 0.4)'
                                        : 'transparent',
                                    '&:hover': {
                                        backgroundColor: 'rgba(0, 230, 170, 0.2)'
                                    }
                                }}
                            >
                                <Typography component="span" sx={{ fontSize: '16px', lineHeight: 1 }}>
                                    {language.flag}
                                </Typography>
                                <Typography sx={{
                                    fontSize: '0.875rem',
                                    color: 'text.primary'
                                }}>
                                    {language.name}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                )}
            </Box>

            {/* Botón de Login */}
            <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/dashboard/home')}
                sx={{
                    minWidth: 'auto',
                    padding: '8px 16px'
                }}
            >
                Login
            </Button>
        </Box>
    );
};

export default LanguageSwitch;
