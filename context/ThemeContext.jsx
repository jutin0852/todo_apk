import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import { colors } from "../contants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";

const themeContext = createContext();

export function ThemeProvider({ children }) {
  const colorScheme = useColorScheme();
  const isdark = colorScheme === "dark";
  const [isDark, setIsDark] = useState(isdark);

  const theme = isDark ? colors["dark"] : colors["light"];

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem("theme");
      if (savedTheme !== null) {
        setIsDark(savedTheme === "dark");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onThemeToggle =async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    try {
      await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.log('Error saving theme:', error);
    }

  };

  return (
    <themeContext.Provider value={{ theme, isDark, onThemeToggle }}>
      {children}
    </themeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(themeContext);
  if (!context) {
    console.log("no theme");
  }
  return context;
}
