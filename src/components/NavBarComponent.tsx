import React, { useEffect, useRef, useState } from 'react';
import { Box, styled } from '@mui/material';
import {
    CiMobile1,
    CiShoppingBasket,
    CiMail,
    CiHome,
    CiUser
} from 'react-icons/ci';
import { useTranslation } from "react-i18next";

const NavigationContainer = styled(Box)(({ theme }) => ({
    width: '92%',
    maxWidth: '400px',
    height: '70px',
    backgroundColor: '#0AB6BC',
    position: 'fixed',
    bottom: '15px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '10px',
    zIndex: 1000,
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    [theme.breakpoints.down('sm')]: {
        bottom: '10px',
    },
}));

const NavigationList = styled('ul')({
    display: 'flex',
    width: '350px',
    padding: 0,
    margin: 0,
    listStyle: 'none',
    pointerEvents: 'auto',
});

const NavigationItem = styled('li')<{ active: boolean }>(({ }) => ({
    position: 'relative',
    width: '70px',
    height: '70px',
    zIndex: 2,
    '&:hover, &:hover *': {
        cursor: 'pointer',
    },
    '& a': {
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        cursor: 'pointer',
        alignItems: 'center',
        flexDirection: 'column',
        width: '100%',
        textAlign: 'center',
        fontWeight: 500,
        textDecoration: 'none',
        color: '#222327',
    },
}));

const IconWrapper = styled('span')<{ active: boolean }>(({ active }) => ({
    position: 'relative',
    display: 'block',
    lineHeight: '75px',
    fontSize: '2.3em',
    textAlign: 'center',
    cursor: 'pointer !important',
    transition: '0.5s',
    color: '#',
    transform: active ? 'translateY(-35px)' : 'none',
}));

const Text = styled('span')<{ active: boolean }>(({ active }) => ({
    position: 'absolute',
    color: '#0a0a0c',
    fontWeight: 400,
    fontSize: '0.75em',
    letterSpacing: '0.05em',
    transition: '0.5s',
    opacity: active ? 1 : 0,
    transform: active ? 'translateY(10px)' : 'translateY(20px)',
}));

const Indicator = styled('div')<{ activeIndex: number }>(({ activeIndex }) => ({
    position: 'absolute',
    top: '-50%',
    width: '70px',
    height: '70px',
    backgroundColor: '#B2F326',
    borderRadius: '50%',
    transition: '0.5s',
    transform: `translateX(calc(70px * ${activeIndex}))`,
    zIndex: 0,
    pointerEvents: 'none',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '-22px',
        width: '20px',
        height: '20px',
        background: 'transparent',
        borderTopRightRadius: '20px',
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        top: '50%',
        right: '-22px',
        width: '20px',
        height: '20px',
        background: 'transparent',
        borderTopLeftRadius: '20px',
    },
}));

interface NavItem {
    id: number;
    text: string;
    icon: React.ReactNode;
    target: string
}

export const NavBarComponent = () => {
    const { t } = useTranslation();
    const [activeIndex, setActiveIndex] = useState(0);
    const isProgrammaticScroll = useRef(false);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const sectionRefs = useRef<(HTMLElement | null)[]>([]);
    const [, setIsFooterVisible] = useState(false);
    const footerObserverRef = useRef<IntersectionObserver | null>(null);

    const navItems: NavItem[] = [
        { id: 0, text: t("footer.home"), icon: <CiHome />, target: "#section0" },
        { id: 1, text: t("footer.about"), icon: <CiMobile1 />, target: "#section1" },
        { id: 2, text: t("footer.users"), icon: <CiUser />, target: "#section2" },
        { id: 3, text: t("footer.services"), icon: <CiShoppingBasket />, target: "#section3" },
        { id: 4, text: t("footer.contact"), icon: <CiMail />, target: "#section4" }
    ];

    const scrollToSection = (target: string, index: number) => {
        isProgrammaticScroll.current = true;
        setActiveIndex(index);

        const element = target === '#section0'
            ? document.documentElement
            : document.querySelector(target);

        if (element) {
            const top = target === '#section0'
                ? 0
                : (element as HTMLElement).offsetTop - 20;

            window.scrollTo({
                top,
                behavior: 'smooth'
            });
        }
        setTimeout(() => {
            isProgrammaticScroll.current = false;
        }, 1000);
    };

    useEffect(() => {
        sectionRefs.current = navItems.map(item =>
            document.querySelector(item.target) as HTMLElement
        );

        observerRef.current = new IntersectionObserver(
            (entries) => {
                if (isProgrammaticScroll.current) return;

                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const idx = sectionRefs.current.indexOf(entry.target as HTMLElement);
                        if (idx !== -1) {
                            setActiveIndex(idx);
                        }
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.5
            }
        );

        sectionRefs.current.forEach(section => {
            if (section) observerRef.current?.observe(section);
        });

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, []);

    useEffect(() => {
        const footerElement = document.querySelector('#footer-section');

        footerObserverRef.current = new IntersectionObserver(
            ([entry]) => {
                setIsFooterVisible(entry.isIntersecting);
            },
            {
                root: null,
                threshold: 0.1
            }
        );

        if (footerElement) {
            footerObserverRef.current.observe(footerElement);
        }

        return () => {
            if (footerObserverRef.current) {
                footerObserverRef.current.disconnect();
            }
        };
    }, []);

    return (
        <NavigationContainer>
            <NavigationList>
                {navItems.map((item) => (
                    <NavigationItem
                        key={item.id}
                        active={activeIndex === item.id}
                        onClick={() => scrollToSection(item.target, item.id)}
                    >
                        <a href={item.target} onClick={(e) => e.preventDefault()}>
                            <IconWrapper active={activeIndex === item.id}>
                                {item.icon}
                            </IconWrapper>
                            <Text active={activeIndex === item.id}>{item.text}</Text>
                        </a>
                    </NavigationItem>
                ))}
                <Indicator activeIndex={activeIndex} />
            </NavigationList>
        </NavigationContainer>
    );
};
