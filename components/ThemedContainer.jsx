import { View, Text, useColorScheme } from "react-native";
import React from "react";
import { colors } from "../contants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

export default function ThemedContainer({ style, ...props }) {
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
