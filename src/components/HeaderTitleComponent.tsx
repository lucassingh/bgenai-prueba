import { Typography } from '@mui/material';

interface TitleProps {
    title: string;
    mb?: number | string | { xs?: number | string; md?: number | string };
}

export const HeaderTitleComponent = ({ title, mb }: TitleProps) => {
    return (
        <Typography
            variant="h3"
            align="center"
            sx={{
                mb: mb || { xs: 4, md: 8 },
                fontSize: { xs: '1.5rem', md: '2rem' },
                fontWeight: 600,
                color: '#fff',
                px: 2
            }}
        >
            {title}
        </Typography>
    );
};
