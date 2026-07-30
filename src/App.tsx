import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { muiTheme } from './theme/muiTheme';
import { CustomThemeProvider } from './context/ThemeContext';
import { Landing } from './Landing';
import { Placeholder } from './pages/Placeholder';

function App() {
    return (
        <ThemeProvider theme={muiTheme}>
            <CustomThemeProvider>
                <CssBaseline />
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route
                            path="/dashboard/home"
                            element={
                                <Placeholder
                                    title="Dashboard"
                                    description="Acá vivirá la app autenticada de BGenAI. Esta landing quedó desacoplada de ese proyecto."
                                />
                            }
                        />
                        <Route
                            path="/evolution"
                            element={
                                <Placeholder
                                    title="BGenAI Evolution"
                                    description="Página de detalle del plan Evolution — pendiente de contenido."
                                />
                            }
                        />
                        <Route
                            path="/terms"
                            element={
                                <Placeholder
                                    title="Términos y condiciones"
                                    description="Contenido legal pendiente de carga."
                                />
                            }
                        />
                    </Routes>
                </BrowserRouter>
            </CustomThemeProvider>
        </ThemeProvider>
    );
}

export default App;
