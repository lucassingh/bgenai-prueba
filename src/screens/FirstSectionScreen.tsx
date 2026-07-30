import { Box, keyframes, Typography, Modal, useMediaQuery } from "@mui/material";
import { LayoutContent } from "../components";
import { motion, Variants } from "framer-motion";
import { Services } from "../components/Services";
import { useState } from "react";
import GradientButton from "../components/StyledComponents";
import { useTranslation } from "react-i18next";

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const textAnimation: Variants = {
    offscreen: {
        scale: 0.95,
        opacity: 0.8,
    },
    onscreen: {
        scale: 1,
        opacity: 1,
        transition: {
            type: "spring" as const,
            bounce: 0.4,
            duration: 1,
        },
    },
};

const modalStyle = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "90%", md: "80%" },
    maxWidth: "900px",
    bgcolor: "#0a0a0c",
    borderRadius: "8px",
    boxShadow: 24,
    p: 2,
    outline: "none",
};

export const FirstSectionScreen = () => {
    const [open, setOpen] = useState(false);
    const { t } = useTranslation();
    const isMobile = useMediaQuery("(max-width:600px)");
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <>
            <LayoutContent
                id="section1"
                layoutType="full"
                backgroundColor="#0a0a0c"
                height={isMobile ? "auto" : "100vh"}
                sectionPadding={{ xs: "80px 6%", md: "0%" }}
            >
                <Box
                    sx={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        px: { xs: 2, md: 0 },
                    }}
                >
                    <motion.div
                        initial="offscreen"
                        whileInView="onscreen"
                        viewport={{ once: false, amount: 0.5 }}
                        variants={textAnimation}
                        style={{ width: "100%" }}
                    >
                        <Typography
                            component="h1"
                            sx={{
                                fontSize: {
                                    xs: "2rem",
                                    sm: "2.5rem",
                                    md: "3rem",
                                    lg: "4.5rem",
                                },
                                fontWeight: 800,
                                lineHeight: 1.2,
                                letterSpacing: "0.5px",
                                background:
                                    "linear-gradient(45deg, #0AB6BC, #B2F326, #ffffff, #0AB6BC)",
                                backgroundSize: "300% 300%",
                                animation: `${gradientAnimation} 8s ease infinite`,
                                WebkitBackgroundClip: "text",
                                MozBackgroundClip: "text",
                                backgroundClip: "text",
                                color: "transparent",
                                mb: { xs: 3, md: 4 },
                                transition: "all 0.5s ease",
                                "&:hover": {
                                    transform: "scale(1.02)",
                                },
                            }}
                        >
                            {t("firstSection.title")}
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                width: "100%",
                                pr: { xs: 2, md: 0 },
                                mt: 4,
                            }}
                        >
                            <GradientButton
                                variant="contained"
                                onClick={handleOpen}
                                sx={{
                                    px: 4,
                                    py: 1.5,
                                    fontSize: "1.1rem",
                                }}
                            >
                                {t("firstSection.seeMore")}
                            </GradientButton>
                        </Box>
                    </motion.div>
                </Box>
            </LayoutContent>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={modalStyle}>
                    <Box
                        sx={{
                            position: "relative",
                            paddingBottom: "56.25%",
                            height: 0,
                            overflow: "hidden",
                        }}
                    >
                        <iframe
                            width="100%"
                            height="100%"
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                border: "none",
                            }}
                            src="https://www.youtube.com/embed/91in2mbSNnc?autoplay=1"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </Box>
                </Box>
            </Modal>

            <Box
                sx={{
                    backgroundColor: "#0a0a0c",
                    padding: "6%",
                }}
            >
                <Services />
            </Box>
        </>
    );
};
