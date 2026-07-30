import i18next from 'i18next';
import React, { useState, useEffect, useRef } from 'react';
import { GoDependabot } from "react-icons/go";
import { motion, AnimatePresence } from 'framer-motion';

const AIassistant: React.FC = () => {
    const [isChatVisible, setIsChatVisible] = useState(false);
    const [showPill, setShowPill] = useState(false);
    const animationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const toggleChat = () => {
        setIsChatVisible(prev => {
            const iframe = document.getElementById('chat-iframe') as HTMLIFrameElement;
            if (!prev && iframe) {
                iframe.style.opacity = '0';
                const chatUrl = import.meta.env.VITE_CHAT_URL;
                iframe.src = `${chatUrl}/1847400?v=${Date.now()}`;
                setTimeout(() => (iframe.style.opacity = '1'), 600);
            }
            return !prev;
        });
    };

    const adjustIframeSize = () => {
        try {
            const iframe = document.getElementById('chat-iframe') as HTMLIFrameElement;
            if (iframe && iframe.contentWindow?.document.body) {
                const body = iframe.contentWindow.document.body;
                iframe.style.height = `${body.scrollHeight}px`;
                iframe.style.width = `${body.scrollWidth}px`;
            }
        } catch (_e) {
            // cross-origin iframe — size adjustment not possible
        }
    };

    useEffect(() => {
        if (animationIntervalRef.current) {
            clearInterval(animationIntervalRef.current);
            animationIntervalRef.current = null;
        }

        if (!isChatVisible) {
            animationIntervalRef.current = setInterval(() => {
                setShowPill(prev => !prev);
            }, 5000);

            return () => {
                if (animationIntervalRef.current) {
                    clearInterval(animationIntervalRef.current);
                }
            };
        } else {
            setShowPill(false);
        }
    }, [isChatVisible]);

    useEffect(() => {
        const iframe = document.getElementById('chat-iframe') as HTMLIFrameElement;
        if (iframe) {
            iframe.addEventListener('load', adjustIframeSize);
        }

        return () => {
            if (iframe) {
                iframe.removeEventListener('load', adjustIframeSize);
            }
        };
    }, []);

     const chatSrc = ``;

    return (
        <div id="chat-wrapper" style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
        }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <AnimatePresence>
                    {showPill && (
                        <motion.div
                            initial={{ opacity: 0, width: 0, marginRight: 0 }}
                            animate={{
                                opacity: 1,
                                width: '170px',
                                marginRight: '-40px',
                                marginTop: '5px',
                                transition: {
                                    duration: 0.5,
                                    ease: "easeOut"
                                }
                            }}
                            exit={{
                                opacity: 0,
                                width: 0,
                                marginRight: 0,
                                transition: {
                                    duration: 0.3,
                                    ease: "easeIn"
                                }
                            }}
                            style={{
                                background: '#b3f32b',
                                borderRadius: '30px',
                                padding: '8px 16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                whiteSpace: 'nowrap',
                                height: '40px',
                                boxShadow: '2px 2px 12px rgba(0, 0, 0, 0.35)',
                                overflow: 'hidden',
                                position: 'relative',
                                top: '0px',
                            }}
                        >
                            <span style={{
                                color: '#0c0c0c',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                fontFamily: 'Arial, sans-serif',
                                minWidth: '110px',
                                textAlign: 'start',
                                display: 'flex',
                                alignItems: 'center',
                                height: '100%',
                            }}>
                                Chateá ahora
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div
                    id="chat-bubble"
                    onClick={toggleChat}
                    style={{
                        width: '65px',
                        height: '65px',
                        zIndex: 9999,
                        borderRadius: '50%',
                        background: '#b3f32b',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '26px',
                        color: 'white',
                        boxShadow: isChatVisible ? '0 0 0 rgba(0,0,0,0)' : '3px 4.5px 15px 4px rgba(0, 0, 0, 0.45)',
                    }}
                    animate={isChatVisible ? {} : {
                        scale: [1, 1.05, 1],
                    }}
                    transition={isChatVisible ? {} : {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <GoDependabot color='#0c0c0c' fontSize={35} />
                </motion.div>
            </div>

            {
                i18next.language === "en" ? (
                    <iframe
                        id="chat-iframe"
                        src={chatSrc}
                        allow="microphone; camera; clipboard-write; encrypted-media; web-share"
                        sandbox="allow-scripts allow-same-origin allow-popups"
                        style={{
                            display: isChatVisible ? 'block' : 'none',
                            position: 'fixed',
                            bottom: '0px',
                            right: '70px',
                            width: '510px',
                            height: '90%',
                            border: 'none',
                            borderRadius: '10px',
                            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
                            zIndex: 999,
                            overflowY: 'hidden',
                        }}
                    />
                ) : (
                        <iframe
                            id="chat-iframe"
                            src={chatSrc}
                            allow="microphone; camera; clipboard-write; encrypted-media; web-share"
                            sandbox="allow-scripts allow-same-origin allow-popups"
                            style={{
                                display: isChatVisible ? 'block' : 'none',
                                position: 'fixed',
                                bottom: '0px',
                                right: '70px',
                                width: '510px',
                                height: '90%',
                                border: 'none',
                                borderRadius: '10px',
                                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
                                zIndex: 999,
                                overflowY: 'hidden',
                            }}
                        />
                )
            }
            <style>
                {`
                    @media only screen and (max-width: 768px) {
                        #chat-iframe {
                            width: 320px !important;
                            height: 90% !important;
                            right: 30px !important;
                            bottom: 45px !important;
                        }
                        video {
                            width: '100%' !important;
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default AIassistant;
