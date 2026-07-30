import { useEffect } from "react";
import { NavBarComponent } from "./components"
import { FirstSectionScreen, FourthSectionScreen, HeroScreen, SecondSectionScreen, ThirdSectionScreen } from "./screens";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { FixedDemoButton } from "./components/FixedDemoButton";
import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/system";
import AIassistant from "./components/IAassistantComponent";

export const Landing = () => {

    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <>
            <NavBarComponent />
            {!isMobile && <FixedDemoButton />}
            <HeroScreen />
            <FirstSectionScreen />
            <SecondSectionScreen />
            <ThirdSectionScreen />
            <FourthSectionScreen />
            <ScrollToTopButton />
            <AIassistant />
        </>
    )
}
