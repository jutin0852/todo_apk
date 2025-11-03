import {
  View,
  Text,
  ImageBackground,
  useColorScheme,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Logo } from "./ui/Logo";
import ThemedTextInput from "./ThemedTextInput";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

interface HeaderProps {
  handleSubmit: (text: string, checked: boolean) => void;
}

export default function Header({ handleSubmit }: HeaderProps) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);

  const { isDark, onThemeToggle } = useTheme();
  const image = !isDark
    ? require("../assets/lightbg.png")
    : require("../assets/darkbg.png");
  return (
    <ImageBackground source={image} style={styles.header} resizeMode="cover">
      <View style={styles.headerView}>
        <Logo />
        <TouchableOpacity onPress={onThemeToggle}>
          {!isDark ? (
            <Ionicons name="moon-sharp" size={32} color="white" />
          ) : (
            <Ionicons name="sunny" size={32} color="white" />
          )}
        </TouchableOpacity>
      </View>
      <View>
        <ThemedTextInput
          placeholder="Create a todo.."
          onSubmitEditing={() => {
            handleSubmit(text, checked);
            setText("");
          }}
          onChangeText={setText}
          returnKeyType="done"
          defaultValue={text}
          checked={checked}
          setChecked={setChecked}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 200,
    width: "100%",
  },
  headerView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 24,
    marginTop: 48,
    marginBottom: 40,
    fontFamily: "josefin-sans",
  },
});
