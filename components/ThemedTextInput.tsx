import { TextInput, View, StyleSheet, TextStyle, StyleProp, TextInputProps } from "react-native";
import { CustomCheckbox } from "./ui/CustomCheckbox";
import { useTheme } from "../context/ThemeContext";

interface TextInputProp extends TextInputProps {
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
  checked: boolean;
  setChecked: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function ThemedTextInput({
  style,
  checked,
  setChecked,
  ...props
}:TextInputProp) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.background,        },
        styles.container,
      ]}
    >
      <CustomCheckbox
        checked={checked}
        onChange={() => {
          setChecked(!checked);
        }}
      />
      <TextInput
        placeholderTextColor={theme.placeholderText}
        style={[
          {
            backgroundColor: theme.background,
            width: "85%",
            flex: 1,
            height: 48,
            borderRadius: 5,
          },

          style,
        ]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 5,
    marginHorizontal: 24,
    height: 48,
    flexDirection: "row",
  },
});
