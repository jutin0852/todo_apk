import { View, Text, useColorScheme, TextStyle, StyleProp } from "react-native";
import React from "react";
import { colors } from "../contants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

interface ContainerProps {
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}
export default function ThemedContainer({ style, ...props }: ContainerProps) {
  const { theme } = useTheme();

  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          backgroundColor: theme.container,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },

        style,
      ]}
      {...props}
    />
  );
}
