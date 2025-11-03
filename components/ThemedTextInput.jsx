import { TextInput, View, StyleSheet } from "react-native";
import { CustomCheckbox } from "./ui/CustomCheckbox";
import { useTheme } from "../context/ThemeContext";

export default function ThemedTextInput({
  style,
  checked,
  setChecked,
  ...props
}) {
    const { theme } = useTheme();
  

  return (
    <View
      style={[
        {
          backgroundColor: theme.background,
          fontFamily: "josefin-sans",
        },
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
