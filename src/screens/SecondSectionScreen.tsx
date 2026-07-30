import { LayoutContent } from "../components";
import { HeaderTitleComponent } from "../components/HeaderTitleComponent";
import img1BP from '../assets/landing/newLanding/img-1BP.gif';
import img2BP from '../assets/landing/newLanding/img-2BP.gif';
import img3BP from '../assets/landing/newLanding/img-3BP.gif';
import { Box, Typography, styled, useTheme, useMediaQuery } from "@mui/material";
import { RevealFromLeft, RevealFromRight } from "../components/design/RevealAnimation";
import { ProcessText } from "../constants";
import GradientButton from "../components/StyledComponents";
import { useTranslation, Trans } from 'react-i18next';

const GradientText = styled('span')(() => ({
    background: `linear-gradient(45deg, #00e6aa, #a8e063)`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    fontWeight: 'bold',
    display: 'inline-block',
    fontSize: 'clamp(3rem, 8vw, 5rem)',
    lineHeight: 1,
    '@media (max-width:600px)': {
        fontSize: 'clamp(2.7rem, 10vw, 6.5rem)',
    }
}));

// SOLO MODIFICAR ESTO: Contenedor de imagen mejorado
const ImageBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    width: '100%',
    height: '100%',
    '& img': {
        width: '700px',
        height: 'auto',
        borderRadius: '50px', // Border radius solicitado
        position: 'relative',
        zIndex: 2,
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)', // Sombra sutil para destacar
        [theme.breakpoints.down('md')]: {
            maxWidth: '90%', // En móvil ocupa casi todo el ancho
            borderRadius: '20px',
        },
        [theme.breakpoints.down('sm')]: {
            borderRadius: '15px',
        }
    }
}));

const ContentBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: theme.spacing(4),
    maxWidth: '600px',
    margin: '0 auto',
    textAlign: 'left',
    [theme.breakpoints.down('md')]: {
        padding: theme.spacing(2),
        textAlign: 'center',
        '& button': {
            alignSelf: 'center'
        }
    }
}));

export const SecondSectionScreen = () => {
    const theme = useTheme();
    const { t } = useTranslation();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const scrollToPricing = (tab: string) => {
        window.location.hash = tab;
        setTimeout(() => {
            const element = document.getElementById('pricing-section');
            if (element) {
                const offset = 35;
                const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({
                    top: elementPosition - offset,
                    behavior: 'smooth'
                });
            }
        }, 50);
    };

    return (
        <>
            <LayoutContent
                id='section2'
                layoutType="split"
                backgroundColors={isMobile ? undefined : { left: '#0a0a0c', right: '#dadada' }}
                backgroundColor={isMobile ? '#0a0a0c' : undefined}
                height={isMobile ? 'auto' : '100vh'}
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <RevealFromLeft>
                    <ContentBox>
                        <HeaderTitleComponent title={t('secondSection.title')} mb={0} />
                        <Typography variant="h3" component="h3" gutterBottom>
                            <GradientText>{t('secondSection.smallBusiness')}</GradientText>
                        </Typography>
                        <Typography variant="body1" color="white" paragraph>
                            <Trans i18nKey="secondSection.smallBusiness_desc" components={{ 1: <ProcessText /> }} />
                        </Typography>
                        <GradientButton variant="contained" onClick={() => scrollToPricing('drive')} width='170px'>
                            {t('secondSection.drive')}
                        </GradientButton>
                    </ContentBox>
                </RevealFromLeft>
                <RevealFromRight>
                    <ImageBox>
                        <img src={img1BP} alt={t('secondSection.smallBusiness')} />
                    </ImageBox>
                </RevealFromRight>
            </LayoutContent>

            <LayoutContent
                layoutType="split"
                backgroundColors={{ left: '#B2F326', right: '#0a0a0c' }}
                backgroundColor={isMobile ? '#0a0a0c' : undefined}
                height="100vh"
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <RevealFromLeft>
                    <ImageBox>
                        <img src={img2BP} alt={t('secondSection.mediumBusiness')} />
                    </ImageBox>
                </RevealFromLeft>
                <RevealFromRight>
                    <ContentBox>
                        <Typography variant="h3" component="h3" gutterBottom>
                            <GradientText>{t('secondSection.mediumBusiness')}</GradientText>
                        </Typography>
                        <Typography variant="body1" color="white" paragraph>
                            <Trans i18nKey="secondSection.mediumBusiness_desc" components={{ 1: <ProcessText /> }} />
                        </Typography>
                        <GradientButton variant="contained" onClick={() => scrollToPricing('foundation')} width='170px'>
                            {t('secondSection.foundation')}
                        </GradientButton>
                    </ContentBox>
                </RevealFromRight>
            </LayoutContent>

            <LayoutContent
                layoutType="split"
                backgroundColors={{ left: '#0a0a0c', right: '#0AB6BC' }}
                height="100vh"
                sectionPadding={{ xs: '80px 6%', md: '6% 0' }}
            >
                <ContentBox>
                    <RevealFromLeft>
                        <Typography variant="h3" component="h3" gutterBottom>
                            <GradientText>{t('secondSection.enterprise')}</GradientText>
                        </Typography>
                        <Typography variant="body1" color="white" paragraph>
                            <Trans i18nKey="secondSection.enterprise_desc" components={{ 1: <ProcessText /> }} />
                        </Typography>
                        <GradientButton variant="contained" onClick={() => scrollToPricing('evolution')} width='170px'>
                            {t('secondSection.evolution')}
                        </GradientButton>
                    </RevealFromLeft>
                </ContentBox>
                <RevealFromRight>
                    <ImageBox>
                        <img src={img3BP} alt={t('secondSection.enterprise')} />
                    </ImageBox>
                </RevealFromRight>
            </LayoutContent>
        </>
    );
};
