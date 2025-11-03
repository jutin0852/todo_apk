import { StyleProp, TextStyle, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface ThemedViewProps {
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}
export default function ThemedView({ style, ...props }: ThemedViewProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        { backgroundColor: theme.background, borderColor: theme.listBorder },
        style,
      ]}
      {...props}
    />
  );
}
