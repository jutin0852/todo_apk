import { Text, } from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function ThemedText({ list, style, ...props }) {
   const { theme } = useTheme();
 
  if (list) {
    return <Text style={[{ color: theme.listText }, style]} {...props} />;
  }
  return (
    <Text
      style={[
        { color: theme.heading, fontWeight: "700", fontFamily: "josefin-sans" },
        style,
      ]}
      {...props}
    />
  );
}
