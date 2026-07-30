import { useEffect, useState } from 'react';
import { Box, styled, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

const TabContainer = styled(Box)(({ theme }) => ({
    position: 'fixed',
    top: '40%',
    left: 0,
    zIndex: 1000,
    [theme.breakpoints.down('sm')]: {
        top: '35%'
    },
}));

const DemoButton = styled(motion.div)(({ theme }) => ({
    background: 'linear-gradient(45deg, #0AB6BC, #B2F326)',
    color: '#1c1c1c',
    border: 'none',
    borderTopRightRadius: '10px',
    borderBottomRightRadius: '10px',
    padding: '20px 10px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    writingMode: 'vertical-rl',
    textOrientation: 'mixed',
    fontWeight: 'bold',
    '&:hover': {
        background: 'linear-gradient(45deg, #B2F326, #FFFFFF)',
    },
    [theme.breakpoints.down('sm')]: {
        padding: '15px 8px',
    },
}));

const ButtonText = styled(Typography)({
    fontWeight: 'bold',
    fontSize: '1rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
});

export const FixedDemoButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > window.innerHeight * 0.8) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const handleDemoClick = () => {
        const contactSection = document.querySelector('#section4');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <TabContainer>
            <AnimatePresence>
                {isVisible && (
                    <DemoButton
                        onClick={handleDemoClick}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        whileHover={{
                            background: 'linear-gradient(45deg, #B2F326, #FFFFFF)',
                            x: 5
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        <a
                            href='https://wa.me/5493513807883'
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <ButtonText variant="body1">
                                Consulta ahora
                            </ButtonText>
                        </a>
                    </DemoButton>
                )}
            </AnimatePresence>
        </TabContainer>
    );
};
