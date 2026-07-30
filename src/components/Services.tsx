import { Trans, useTranslation } from 'react-i18next';
import { useBrainwaveServices, ProcessText } from "../constants";
import service1aa from "../assets/landing/newLanding/services/service-1a.png";
import service1a from "../assets/landing/newLanding/services/service-1.pnga.gif";
import service2b from "../assets/landing/newLanding/services/service-2b.gif";
import service3aaa from "../assets/landing/newLanding/services/service3aaa.gif";
import service3a from "../assets/landing/newLanding/services/service-3a.gif";
import check from "../assets/landing/newLanding/check.png";
import { Box, Typography, List, ListItem, ListItemIcon } from '@mui/material';
import { RevealFromLeft, RevealFromRight, RevealZoom } from "./design/RevealAnimation";
import { HeaderTitleComponent } from "./HeaderTitleComponent";

export const Services = () => {
    const { t } = useTranslation();
    const services = useBrainwaveServices();

    return (
        <Box position="relative">
            <Box sx={{ maxWidth: { xs: '100%', md: '1200px' }, margin: '0 auto', paddingX: { xs: '20px', md: '40px' } }}>
                <HeaderTitleComponent title={t('whyUnique')} />

                <Box
                    position="relative"
                    zIndex={1}
                    display="flex"
                    flexDirection={{ xs: 'column', lg: 'row' }}
                    marginBottom={4}
                    gap={4}
                    sx={{ '& > *': { width: { xs: '100%', lg: '49%' }, flexShrink: 0 } }}
                >
                    <RevealFromLeft>
                        <Box position="relative" minHeight={{ xs: '30rem', md: '100%' }} sx={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '20px', overflow: 'hidden' }}>
                            <Box position="absolute" sx={{ inset: 0, borderRadius: '20px' }}>
                                <Box component="img" src={service1a} alt="robot" sx={{ height: { xs: '60%', md: '75%' }, width: '100%', objectFit: 'cover', borderRadius: '20px', objectPosition: 'center' }} />
                            </Box>
                            <Box position="absolute" top={0} right={0} bottom={0} left={0} display="flex" flexDirection="column" justifyContent="flex-end" p={{ xs: 4, md: 8 }} sx={{ background: 'linear-gradient(to bottom, rgba(13, 16, 23, 0) 0%, rgba(13, 16, 23, 0.9) 90%)' }}>
                                <Typography variant="h4" mb={4} sx={{ color: '#B2F326', fontSize: '1.8rem' }}>{t('easyToUse')}</Typography>
                                <Typography variant="body2" mb={3} sx={{ color: '#fff', fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                    <Trans i18nKey="easyToUseDescription" components={{ 1: <ProcessText /> }} />
                                </Typography>
                            </Box>
                        </Box>
                    </RevealFromLeft>

                    <RevealFromRight>
                        <Box position="relative" minHeight={{ xs: '25rem', md: '39rem' }} sx={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(13, 16, 23, 0.7)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <Box py={{ xs: 6, md: 12 }} px={{ xs: 3, xl: 8 }} sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <Typography variant="h4" mb={4} sx={{ color: '#B2F326', fontSize: '1.8rem' }}>{t('quickImplementation')}</Typography>
                                <Typography variant="body2" mb={2} sx={{ color: '#fff', fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                    <Trans i18nKey="quickImplementationDescription" components={{ 1: <ProcessText /> }} />
                                </Typography>
                            </Box>
                            <Box position="relative" height={{ xs: '15rem', md: '20rem' }} sx={{ backgroundColor: 'rgba(13, 16, 23, 0.8)', borderRadius: '0.75rem', overflow: 'hidden' }}>
                                <Box component="img" src={service3a} alt="Implementation" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </Box>
                        </Box>
                    </RevealFromRight>
                </Box>

                <RevealZoom>
                    <Box position="relative" zIndex={1} display="flex" flexDirection={{ xs: 'column', md: 'row' }} alignItems="center" minHeight={{ xs: 'auto', md: '39rem' }} height={{ xl: '46rem' }} mb={2} p={{ xs: 4, lg: 20 }} sx={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '1.5rem', overflow: 'hidden' }}>
                        <Box position={{ xs: 'relative', md: 'absolute' }} top={0} left={0} width={{ xs: '100%', md: '60%', xl: 'auto' }} height={{ xs: '20rem', md: '100%' }} sx={{ pointerEvents: 'none', mb: { xs: 4, md: 0 } }}>
                            <Box component="img" src={service1aa} alt="Personalization" sx={{ width: '70%', height: '100%', objectFit: 'cover', objectPosition: 'center', '@media (min-width: 900px)': { objectPosition: 'right' } }} />
                        </Box>
                        <Box position="relative" zIndex={1} maxWidth="17rem" ml={{ md: 'auto' }} sx={{ width: { xs: '100%', md: 'auto' } }}>
                            <Typography variant="h4" mb={4} sx={{ color: '#B2F326', fontSize: '1.8rem' }}>{t('totalCustomization')}</Typography>
                            <Typography variant="body2" mb={3} sx={{ color: '#fff', fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                <Trans i18nKey="totalCustomizationDescription" components={{ 1: <ProcessText /> }} />
                            </Typography>
                            <List sx={{ width: '100%' }}>
                                {services.map((item, index) => (
                                    <ListItem key={index} sx={{ py: 2, borderTop: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', alignItems: 'flex-start' }}>
                                        <ListItemIcon sx={{ minWidth: 24, mr: 2 }}>
                                            <Box component="img" src={check} width={24} height={24} />
                                        </ListItemIcon>
                                        <Typography color="#fff" sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>{item}</Typography>
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    </Box>
                </RevealZoom>

                <Box position="relative" zIndex={1} display="flex" flexDirection={{ xs: 'column', lg: 'row' }} gap={4} marginTop={4} alignItems="stretch" sx={{ '& > *': { width: { xs: '100%', lg: '49%' }, flexShrink: 0 } }}>
                    <RevealFromLeft>
                        <Box position="relative" minHeight={{ xs: '30rem', md: '39rem' }} sx={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '1.5rem', overflow: 'hidden', backgroundColor: 'rgba(13, 16, 23, 0.7)', order: { xs: 1, lg: 0 }, display: 'flex', flexDirection: 'column' }}>
                            <Box py={{ xs: 6, md: 12 }} px={{ xs: 3, xl: 8 }} sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <Typography variant="h4" mb={4} sx={{ color: '#B2F326', fontSize: '1.8rem' }}>{t('scalability')}</Typography>
                                <Typography variant="body2" mb={2} sx={{ color: '#fff', fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                    <Trans i18nKey="scalabilityDescription" components={{ 1: <ProcessText /> }} />
                                </Typography>
                            </Box>
                            <Box height={{ xs: '15rem', md: '20rem' }} sx={{ backgroundColor: 'rgba(13, 16, 23, 0.8)', borderRadius: '0.75rem', overflow: 'hidden' }}>
                                <Box component="img" src={service3aaa} alt="Scalability" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </Box>
                        </Box>
                    </RevealFromLeft>

                    <RevealFromRight>
                        <Box position="relative" minHeight={{ xs: '25rem', md: '100%' }} sx={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '1.5rem', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <Box position="absolute" sx={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                                <Box component="img" src={service2b} alt="LATAM Focus" sx={{ height: '100%', width: '100%', objectFit: 'cover', objectPosition: 'center' }} />
                            </Box>
                            <Box position="absolute" top={0} right={0} bottom={0} left={0} display="flex" flexDirection="column" justifyContent="flex-end" p={{ xs: 4, md: 8 }} sx={{ background: 'linear-gradient(to bottom, rgba(13, 16, 23, 0) 0%, rgba(13, 16, 23, 0.9) 90%)' }}>
                                <Typography variant="h4" mb={4} sx={{ color: '#B2F326', fontSize: '1.8rem' }}>{t('latamFocus')}</Typography>
                                <Typography variant="body2" mb={3} sx={{ color: '#fff', fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                    <Trans i18nKey="latamFocusDescription" components={{ 1: <ProcessText /> }} />
                                </Typography>
                            </Box>
                        </Box>
                    </RevealFromRight>
                </Box>
            </Box>
        </Box>
    );
};
