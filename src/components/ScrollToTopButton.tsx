import { useEffect, useState } from 'react';
import { Box, styled } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { CiCircleChevUp } from "react-icons/ci";

const ButtonContainer = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: '100px',
    right: '20px',
    zIndex: 1000,
    [theme.breakpoints.down('sm')]: {
        right: '10px',
        bottom: '170px'
    },
}));

const ScrollButton = styled(motion.button)({
    backgroundColor: '#0AB6BC',
    color: '#0a0a0c',
    border: 'none',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    '&:hover': {
        backgroundColor: '#B2F326',
    },
});

export const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            const heroHeight = window.innerHeight;
            if (window.scrollY > heroHeight * 0.8) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <ButtonContainer>
            <AnimatePresence>
                {isVisible && (
                    <ScrollButton
                        onClick={scrollToTop}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >
                        <CiCircleChevUp fontSize="50px" />
                    </ScrollButton>
                )}
            </AnimatePresence>
        </ButtonContainer>
    );
};
