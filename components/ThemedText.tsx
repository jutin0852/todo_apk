// components/ThemedText.tsx
import { Text, TextProps, StyleProp, TextStyle } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface ThemedTextProps extends TextProps {
  list?: boolean;
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

export default function ThemedText({ 
  list, 
  style, 
  children,
  ...props 
}: ThemedTextProps) {
  const { theme } = useTheme();

  if (list) {
    return (
      <Text style={[{ color: theme.listText }, style]} {...props}>
        {children}
      </Text>
    );
  }
  
  return (
    <Text
      style={[
        { 
          color: theme.heading, 
          fontWeight: "700", 
          fontFamily: "josefin-sans" 
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}