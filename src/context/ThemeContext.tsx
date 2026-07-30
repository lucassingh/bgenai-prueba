import React, { createContext, useContext, ReactNode } from 'react';
import { themePalette } from '../config/theme.config';

interface CustomThemeContextValue {
  theme: typeof themePalette;
  isDark: boolean;
}

const CustomThemeContext = createContext<CustomThemeContextValue>({
  theme: themePalette,
  isDark: true,
});

export const CustomThemeProvider = ({ children }: { children: ReactNode }) => {
  return (
    <CustomThemeContext.Provider value={{ theme: themePalette, isDark: true }}>
      {children}
    </CustomThemeContext.Provider>
  );
};

export const useCustomTheme = () => useContext(CustomThemeContext);
