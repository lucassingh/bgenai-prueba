import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import { motion, useMotionValue } from 'framer-motion';

const SliderContainer = styled(Box)({
    width: '100%',
    overflow: 'hidden',
    backgroundColor: '#0a0a0c',
    padding: '16px 0',
    borderBottom: '1px solid #ffffff20',
});

const SliderContent = styled(motion.div)({
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
});

const SliderItem = styled(Typography)({
    color: '#fff',
    fontSize: '4rem',
    fontWeight: 500,
    margin: '0 40px',
    display: 'inline-block',
    transition: 'color 0.3s ease',
    '&:hover': {
        color: '#B2F326',
        cursor: 'pointer',
    },
    '@media (max-width: 768px)': {
        fontSize: '1.2rem',
        margin: '0 20px',
    },
});

const SliderSeparator = styled('span')({
    color: '#B2F326',
    fontSize: '1.8rem',
    margin: '0 10px',
});

interface SliderDataItem {
    type: 'text' | 'separator' | 'link';
    content?: string;
    href?: string;
}

const InfiniteSlider = () => {
    const items: SliderDataItem[] = [
        { type: 'text', content: 'Powered By Bizit Global' },
        { type: 'separator' },
        { type: 'text', content: 'Av. La Voz del Interior 7000' },
        { type: 'separator' },
        { type: 'text', content: 'Oficina 305, X5019DBD, Córdoba - Argentina' },
        { type: 'separator' },
        { type: 'link', content: '+54 351 570 2513', href: 'tel:+543515702513' },
        { type: 'separator' },
        { type: 'link', content: 'info@bizitglobal.com', href: 'mailto:info@bizitglobal.com' },
        { type: 'separator' },
        { type: 'link', content: 'Facebook', href: 'https://www.facebook.com/bizitglobal/?locale=es_LA' },
        { type: 'separator' },
        { type: 'link', content: 'LinkedIn', href: 'https://www.linkedin.com/company/bizitglobal/' },
        { type: 'separator' },
        { type: 'link', content: 'Instagram', href: 'https://www.instagram.com/bizitglobal/' },
    ];

    const duplicatedItems = [...items, ...items, ...items];
    const x = useMotionValue(0);
    const [isHovered, setIsHovered] = React.useState(false);
    const animationRef = React.useRef<number>();
    const sliderWidthRef = React.useRef<number>(0);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const lastProgressRef = React.useRef<number>(0);
    const lastTimestampRef = React.useRef<number>(0);

    React.useEffect(() => {
        if (contentRef.current) {
            sliderWidthRef.current = contentRef.current.scrollWidth / 3;
        }
    }, []);

    const startAnimation = (continueFromLastPosition = false) => {
        let startTime: number;
        let progress = continueFromLastPosition ? lastProgressRef.current : 0;
        const duration = 30000;

        const animate = (timestamp: number) => {
            if (!startTime) {
                startTime = timestamp - (progress * duration);
                lastTimestampRef.current = timestamp;
            }

            const elapsed = timestamp - startTime;
            progress = elapsed / duration;
            lastProgressRef.current = progress % 1;

            if (progress < 1) {
                x.set(-progress * sliderWidthRef.current);
            } else {
                x.set(-(progress % 1) * sliderWidthRef.current);
            }

            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
        }
    };

    React.useEffect(() => {
        if (!isHovered) {
            startAnimation(true);
        } else {
            stopAnimation();
        }

        return () => {
            stopAnimation();
        };
    }, [isHovered]);

    const handleClick = (href: string) => {
        window.open(href, '_blank');
    };

    return (
        <SliderContainer
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <SliderContent
                ref={contentRef}
                style={{
                    x,
                    cursor: isHovered ? 'pointer' : 'default',
                }}
            >
                {duplicatedItems.map((item, index) => {
                    if (item.type === 'separator') {
                        return <SliderSeparator key={`separator-${index}`}>*</SliderSeparator>;
                    }

                    if (item.type === 'link') {
                        return (
                            <React.Fragment key={`${item.content}-${index}`}>
                                <SliderItem
                                    onClick={() => handleClick(item.href!)}
                                    sx={{ cursor: 'pointer' }}
                                >
                                    {item.content}
                                </SliderItem>
                                {index < duplicatedItems.length - 1 && items[(index + 1) % items.length].type !== 'separator' && (
                                    <SliderSeparator>*</SliderSeparator>
                                )}
                            </React.Fragment>
                        );
                    }

                    return (
                        <React.Fragment key={`${item.content}-${index}`}>
                            <SliderItem>{item.content}</SliderItem>
                            {index < duplicatedItems.length - 1 && items[(index + 1) % items.length].type !== 'separator' && (
                                <SliderSeparator>*</SliderSeparator>
                            )}
                        </React.Fragment>
                    );
                })}
            </SliderContent>
        </SliderContainer>
    );
};

export default InfiniteSlider;
