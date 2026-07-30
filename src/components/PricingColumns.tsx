import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

const spinAnim = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const DRIVE_ACCENT = '#dadada';
const FOUNDATION_ACCENT = '#B2F326';
const EVO_ACCENT = '#0AB6BC';
const FONT = "'Fustat', 'Inter', sans-serif";

const DRIVE_FEATURES = [
    '1 agente IA preconfigurado',
    'Flujos conversacionales sobre LLMs',
    'Respuestas adaptadas a tu negocio',
    'Integración Web y WhatsApp',
    'Gestión de stock en agentes de venta',
];

const FOUNDATION_FEATURES = [
    'Hasta 3 agentes en paralelo',
    'Plataforma no-code autogestionable',
    'Multicanal: Web, WhatsApp, Messenger',
    'Integración con CRM/ERP via API',
    'Métricas de uso y scraping web',
];

const EVOLUTION_FEATURES = [
    'Ejecuta procesos, no solo responde — actúa sobre tus sistemas con lógica de negocio',
    'Conectada a CRM, ERP, LMS, BI, Gmail, Drive, WhatsApp y más sistemas core',
    'Diseñada e implementada por Bizit Global según los objetivos de tu organización',
    'Gobernanza, trazabilidad y SLA enterprise para operaciones de alto impacto',
];

const EVOLUTION_AREAS = ['Ventas', 'RRHH', 'Marketing', 'Legal', 'Finanzas', 'Operaciones', 'IT', 'Soporte'];

function CheckIcon({ accent }: { accent: string }) {
    return (
        <Box
            sx={{
                width: '20px',
                minWidth: '20px',
                height: '20px',
                borderRadius: '50%',
                border: `1.5px solid ${accent}`,
                backgroundColor: `${accent}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                mt: '2px',
            }}
        >
            <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                <path
                    d="M1 3.5L3.2 5.8L8 1"
                    stroke={accent}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </Box>
    );
}

function FeatureList({ features, accent }: { features: string[]; accent: string }) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            {features.map((feature, i) => (
                <Box key={i} sx={{ display: 'flex', gap: '11px', alignItems: 'flex-start' }}>
                    <CheckIcon accent={accent} />
                    <Typography
                        sx={{
                            fontSize: '14px',
                            color: '#d0d0de',
                            lineHeight: 1.6,
                            fontFamily: FONT,
                            fontWeight: 400,
                        }}
                    >
                        {feature}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}

function AudienceChip({ label, accent = DRIVE_ACCENT }: { label: string; accent?: string }) {
    return (
        <Box
            sx={{
                display: 'inline-flex',
                width: 'fit-content',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: `${accent}12`,
                color: accent,
                fontSize: '11.5px',
                fontWeight: 500,
                px: '12px',
                py: '4px',
                borderRadius: '20px',
                border: `1px solid ${accent}30`,
                fontFamily: FONT,
            }}
        >
            <Box sx={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: accent, opacity: 0.7 }} />
            {label}
        </Box>
    );
}

const cardShared = {
    position: 'relative',
    borderRadius: '18px',
    p: { xs: '28px 24px', md: '34px 30px' },
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
} as const;

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number], delay },
    }),
};

export const PricingColumns: React.FC = () => {
    return (
        <Box sx={{ width: '100%', maxWidth: '1180px', mx: 'auto', px: { xs: '16px', md: '0' } }}>

            {/* ── Section Header ── */}
            <Box sx={{ textAlign: 'center', mb: { xs: '44px', md: '72px' } }}>
                <Box
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(178, 243, 38, 0.05)',
                        border: '1px solid rgba(178, 243, 38, 0.18)',
                        borderRadius: '24px',
                        px: '16px',
                        py: '6px',
                        mb: '24px',
                    }}
                >
                    <Box
                        sx={{
                            width: '7px', height: '7px', borderRadius: '50%',
                            backgroundColor: DRIVE_ACCENT,
                            boxShadow: `0 0 8px ${DRIVE_ACCENT}`,
                        }}
                    />
                    <Typography
                        sx={{
                            color: DRIVE_ACCENT,
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            fontFamily: FONT,
                        }}
                    >
                        Niveles de servicio
                    </Typography>
                </Box>

                <Typography
                    variant="h2"
                    sx={{
                        fontSize: { xs: '2.4rem', md: '3.6rem' },
                        fontWeight: 800,
                        background: 'linear-gradient(105deg, #B2F326 0%, #7BE830 30%, #0AB6BC 70%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        lineHeight: 1.08,
                        mb: '18px',
                        fontFamily: FONT,
                        letterSpacing: '-0.02em',
                    }}
                >
                    Elegí tu nivel de IA
                </Typography>

                <Typography
                    sx={{
                        color: 'rgba(255,255,255,0.42)',
                        fontSize: { xs: '0.95rem', md: '1.05rem' },
                        maxWidth: '500px',
                        mx: 'auto',
                        lineHeight: 1.7,
                        fontFamily: FONT,
                    }}
                >
                    Desde un primer agente hasta la infraestructura completa que cubre cada área de tu organización.
                </Typography>
            </Box>

            {/* ── Cards Grid ── */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                    gap: { xs: '20px', md: '16px' },
                    alignItems: 'stretch',
                }}
            >
                {/* ──────────── DRIVE ──────────── */}
                <MotionBox
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0}
                    sx={{
                        ...cardShared,
                        backgroundColor: '#17171e',
                        backgroundImage: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(218, 218, 218, 0.05) 0%, transparent 100%)',
                        border: '1px solid rgba(218, 218, 218, 0.12)',
                        '&:hover': {
                            transform: 'translateY(-7px)',
                            borderColor: 'rgba(218, 218, 218, 0.30)',
                            boxShadow: '0 24px 60px rgba(218, 218, 218, 0.07), 0 0 0 1px rgba(218, 218, 218, 0.06)',
                        },
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0, left: '18%', right: '18%', height: '2px',
                            background: 'linear-gradient(90deg, transparent, #dadada 50%, transparent)',
                            borderRadius: '0 0 2px 2px',
                        },
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: DRIVE_ACCENT,
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                mb: '10px',
                                fontFamily: FONT,
                                opacity: 0.85,
                            }}
                        >
                            Proceso
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: { xs: '22px', md: '24px' },
                                fontWeight: 700,
                                color: '#ffffff',
                                lineHeight: 1.2,
                                mb: '6px',
                                fontFamily: FONT,
                                letterSpacing: '-0.01em',
                            }}
                        >
                            DRIVE
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '14px',
                                color: 'rgba(255,255,255,0.45)',
                                lineHeight: 1.5,
                                fontFamily: FONT,
                            }}
                        >
                            IA lista para un proceso clave
                        </Typography>
                    </Box>

                    <AudienceChip label="Para pymes y startups" />

                    <FeatureList features={DRIVE_FEATURES} accent={DRIVE_ACCENT} />

                    <Box
                        sx={{
                            borderTop: '1px solid rgba(255,255,255,0.07)',
                            pt: '20px',
                            mt: 'auto',
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: '10px',
                                color: 'rgba(255,255,255,0.3)',
                                mb: '6px',
                                fontFamily: FONT,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                fontWeight: 500,
                            }}
                        >
                            Inversión mensual
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '6px', mb: '4px' }}>
                            <Typography
                                sx={{
                                    fontSize: { xs: '36px', md: '40px' },
                                    fontWeight: 800,
                                    color: '#ffffff',
                                    lineHeight: 1,
                                    fontFamily: FONT,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                U$D 189
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: 'rgba(255,255,255,0.35)',
                                    fontFamily: FONT,
                                }}
                            >
                                / mes
                            </Typography>
                        </Box>
                        <Typography
                            sx={{
                                fontSize: '12px',
                                color: 'rgba(255,255,255,0.28)',
                                mb: '18px',
                                fontFamily: FONT,
                            }}
                        >
                            Incluye mantenimiento y soporte
                        </Typography>
                        <Box
                            component="a"
                            href="https://bizitglobal.odoo.com/formulario-bizit"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                backgroundColor: DRIVE_ACCENT,
                                color: '#0a0a0c',
                                borderRadius: '10px',
                                py: '12px',
                                fontSize: '14px',
                                fontWeight: 700,
                                textDecoration: 'none',
                                fontFamily: FONT,
                                cursor: 'pointer',
                                transition: 'opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                                '&:hover': {
                                    opacity: 0.9,
                                    transform: 'translateY(-1px)',
                                    boxShadow: `0 8px 24px rgba(218, 218, 218, 0.25)`,
                                },
                            }}
                        >
                            Solicitá una demo
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M3 7h8M8 4l3 3-3 3" stroke="#0a0a0c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Box>
                    </Box>
                </MotionBox>

                {/* ──────────── FOUNDATION ──────────── */}
                <MotionBox
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.1}
                    sx={{
                        ...cardShared,
                        backgroundColor: '#15151c',
                        backgroundImage: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(178, 243, 38, 0.07) 0%, transparent 100%)',
                        border: '1px solid rgba(178, 243, 38, 0.14)',
                        '&:hover': {
                            transform: 'translateY(-7px)',
                            borderColor: 'rgba(178, 243, 38, 0.38)',
                            boxShadow: '0 24px 60px rgba(178, 243, 38, 0.1), 0 0 0 1px rgba(178, 243, 38, 0.08)',
                        },
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0, left: '18%', right: '18%', height: '2px',
                            background: 'linear-gradient(90deg, transparent, #B2F326 50%, transparent)',
                            borderRadius: '0 0 2px 2px',
                        },
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: FOUNDATION_ACCENT,
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                mb: '10px',
                                fontFamily: FONT,
                                opacity: 0.85,
                            }}
                        >
                            Herramienta
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: { xs: '22px', md: '24px' },
                                fontWeight: 700,
                                color: '#ffffff',
                                lineHeight: 1.2,
                                mb: '6px',
                                fontFamily: FONT,
                                letterSpacing: '-0.01em',
                            }}
                        >
                            FOUNDATION
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '14px',
                                color: 'rgba(255,255,255,0.45)',
                                lineHeight: 1.5,
                                fontFamily: FONT,
                            }}
                        >
                            Creá y gestioná tus propios agentes, sin código
                        </Typography>
                    </Box>

                    <AudienceChip label="Para empresas medianas" accent={FOUNDATION_ACCENT} />

                    <FeatureList features={FOUNDATION_FEATURES} accent={FOUNDATION_ACCENT} />

                    <Box sx={{ borderTop: '1px solid rgba(178, 243, 38, 0.1)', pt: '20px', mt: 'auto' }}>
                        <Typography
                            sx={{
                                fontSize: '13.5px',
                                color: 'rgba(255,255,255,0.38)',
                                mb: '18px',
                                lineHeight: 1.6,
                                fontFamily: FONT,
                            }}
                        >
                            Adaptado a las necesidades y escala de tu equipo.
                        </Typography>
                        <Box
                            component="a"
                            href="https://bizitglobal.odoo.com/formulario-bizit"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                backgroundColor: FOUNDATION_ACCENT,
                                color: '#0a0a0c',
                                borderRadius: '10px',
                                py: '12px',
                                fontSize: '14px',
                                fontWeight: 700,
                                textDecoration: 'none',
                                fontFamily: FONT,
                                cursor: 'pointer',
                                transition: 'opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                                '&:hover': {
                                    opacity: 0.9,
                                    transform: 'translateY(-1px)',
                                    boxShadow: `0 8px 24px rgba(178, 243, 38, 0.35)`,
                                },
                            }}
                        >
                            Consultá con un especialista
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M3 7h8M8 4l3 3-3 3" stroke="#0a0a0c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Box>
                    </Box>
                </MotionBox>

                {/* ──────────── EVOLUTION ──────────── */}
                <MotionBox
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.2}
                    sx={{
                        position: 'relative',
                        borderRadius: '18px',
                        overflow: 'hidden',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-7px)',
                            boxShadow: '0 28px 70px rgba(10, 182, 188, 0.22)',
                        },
                        // Spinning comet — the border-trace beam
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            width: '200%',
                            height: '200%',
                            top: '-50%',
                            left: '-50%',
                            background: `conic-gradient(
                                at 50% 50%,
                                transparent 0deg,
                                transparent 290deg,
                                rgba(10, 182, 188, 0.12) 320deg,
                                rgba(10, 182, 188, 0.5) 348deg,
                                #0AB6BC 356deg,
                                rgba(10, 182, 188, 0.5) 360deg
                            )`,
                            animation: `${spinAnim} 5s linear infinite`,
                            zIndex: 0,
                        },
                        // Inner fill — reveals only the border ring
                        '&::after': {
                            content: '""',
                            position: 'absolute',
                            inset: '1.5px',
                            background: [
                                'radial-gradient(ellipse 90% 45% at 50% 0%, rgba(10, 182, 188, 0.1) 0%, transparent 100%)',
                                'radial-gradient(ellipse 60% 30% at 80% 100%, rgba(10, 182, 188, 0.05) 0%, transparent 100%)',
                                '#08181f',
                            ].join(', '),
                            borderRadius: '16.5px',
                            zIndex: 1,
                        },
                    }}
                >
                    {/* Enterprise badge — above inner fill */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: { xs: '14px', md: 0 },
                            right: '16px',
                            backgroundColor: EVO_ACCENT,
                            color: '#040e10',
                            fontSize: '9.5px',
                            fontWeight: 800,
                            px: '10px',
                            py: '4px',
                            borderRadius: { xs: '6px', md: '0 0 8px 8px' },
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            fontFamily: FONT,
                            zIndex: 10,
                            boxShadow: `0 4px 16px rgba(10, 182, 188, 0.4)`,
                        }}
                    >
                        Enterprise
                    </Box>

                    {/* Content — above inner fill */}
                    <Box
                        sx={{
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '20px',
                            p: { xs: '28px 24px', md: '34px 30px' },
                            height: '100%',
                        }}
                    >
                        <Box sx={{ pt: { xs: '28px', md: '2px' } }}>
                            <Typography
                                sx={{
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    color: EVO_ACCENT,
                                    letterSpacing: '0.18em',
                                    textTransform: 'uppercase',
                                    mb: '10px',
                                    fontFamily: FONT,
                                    opacity: 0.85,
                                }}
                            >
                                Capa de IA
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: { xs: '22px', md: '24px' },
                                    fontWeight: 700,
                                    color: '#ffffff',
                                    lineHeight: 1.2,
                                    mb: '6px',
                                    fontFamily: FONT,
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                EVOLUTION
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: 'rgba(10, 182, 188, 0.6)',
                                    lineHeight: 1.5,
                                    fontFamily: FONT,
                                }}
                            >
                                La infraestructura de IA que transforma cada área de tu organización
                            </Typography>
                        </Box>

                        {/* Area chips */}
                        <Box>
                            <Typography
                                sx={{
                                    fontSize: '10px',
                                    color: 'rgba(10, 182, 188, 0.4)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.12em',
                                    mb: '9px',
                                    fontFamily: FONT,
                                    fontWeight: 600,
                                }}
                            >
                                Áreas cubiertas
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                {EVOLUTION_AREAS.map((area) => (
                                    <Box
                                        key={area}
                                        sx={{
                                            backgroundColor: 'rgba(10, 182, 188, 0.08)',
                                            color: EVO_ACCENT,
                                            fontSize: '11.5px',
                                            fontWeight: 500,
                                            px: '9px',
                                            py: '3.5px',
                                            borderRadius: '4px',
                                            border: '1px solid rgba(10, 182, 188, 0.2)',
                                            fontFamily: FONT,
                                            transition: 'background-color 0.2s ease',
                                            '&:hover': { backgroundColor: 'rgba(10, 182, 188, 0.14)' },
                                        }}
                                    >
                                        {area}
                                    </Box>
                                ))}
                            </Box>
                        </Box>

                        <FeatureList features={EVOLUTION_FEATURES} accent={EVO_ACCENT} />

                        <Box sx={{ borderTop: '1px solid rgba(10, 182, 188, 0.12)', pt: '20px', mt: 'auto' }}>
                            <Typography
                                sx={{
                                    fontSize: '13.5px',
                                    color: 'rgba(10, 182, 188, 0.4)',
                                    mb: '18px',
                                    lineHeight: 1.6,
                                    fontFamily: FONT,
                                }}
                            >
                                Propuesta personalizada según objetivos y procesos de tu organización.
                            </Typography>
                            <Link to="/evolution" style={{ textDecoration: 'none', display: 'block' }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '6px',
                                        backgroundColor: EVO_ACCENT,
                                        color: '#040e10',
                                        borderRadius: '10px',
                                        py: '12px',
                                        fontSize: '14px',
                                        fontWeight: 700,
                                        fontFamily: FONT,
                                        cursor: 'pointer',
                                        transition: 'opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                                        '&:hover': {
                                            opacity: 0.9,
                                            transform: 'translateY(-1px)',
                                            boxShadow: `0 8px 24px rgba(10, 182, 188, 0.4)`,
                                        },
                                    }}
                                >
                                    Conocé BGenAI Evolution
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M3 7h8M8 4l3 3-3 3" stroke="#040e10" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Box>
                            </Link>
                        </Box>
                    </Box>
                </MotionBox>
            </Box>
        </Box>
    );
};
