import { Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

interface PlaceholderProps {
    title: string;
    description: string;
}

export const Placeholder = ({ title, description }: PlaceholderProps) => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                width: '100%',
                backgroundColor: '#0a0a0c',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '10%',
                gap: 2,
            }}
        >
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {title}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', maxWidth: 480 }}>
                {description}
            </Typography>
            <Link to="/" style={{ color: '#B2F326', marginTop: '1rem' }}>
                Volver al inicio
            </Link>
        </Box>
    );
};
