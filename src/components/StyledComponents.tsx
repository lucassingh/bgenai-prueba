import { Button, ButtonProps, styled } from '@mui/material';
import React from 'react';

interface GradientButtonProps extends ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    width?: string | number;
    fullWidth?: boolean;
}

const StyledGradientButton = styled(Button)<{ width?: string | number }>(({ width }) => ({
    background: 'linear-gradient(45deg, #0AB6BC, #B2F326)',
    fontWeight: 'bold',
    color: '#1c1c1c',
    width: width,
    '&:hover': {
        background: 'linear-gradient(45deg, #B2F326, #FFFFFF)',
        boxShadow: '0 4px 8px 0 #0AB6BC40'
    },
    transition: 'all 0.3s ease',
    minWidth: 'unset',
}));

const GradientButton: React.FC<GradientButtonProps> = ({
    children,
    onClick,
    width,
    fullWidth,
    ...props
}) => {
    return (
        <StyledGradientButton
            onClick={onClick}
            variant="contained"
            width={fullWidth ? '100%' : width}
            fullWidth={fullWidth}
            {...props}
        >
            {children}
        </StyledGradientButton>
    );
};

export default GradientButton;
