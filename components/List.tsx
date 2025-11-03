import React, { useState } from "react";
import { CustomCheckbox } from "./ui/CustomCheckbox";
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
} from "react-native";
import ThemedText from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import ThemedView from "./ThemedView";
import { useTheme } from "../context/ThemeContext";
import { Id } from "../convex/_generated/dataModel";
import { Task } from "../types/task";

interface TaskProps {
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
  onDelete: () => void;
  handleChange: (checked: boolean) => void;
  completed: boolean;
}

export default function List({
  children,
  style,
  onDelete,
  handleChange,
  completed,
  ...props
}: TaskProps) {
  const { theme } = useTheme();
  return (
    <ThemedView style={[styles.container, style]} {...props}>
      <CustomCheckbox checked={completed} onChange={handleChange} />

      <ThemedText
        list={true}
        style={[styles.text, completed && styles.completed]}
      >
        {children}
      </ThemedText>

      <TouchableOpacity
        onPress={onDelete}
        style={{ position: "absolute", right: 20, top: 25 }}
      >
        <Feather name="x" size={24} color={theme.delete} />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingBottom: 16,

    paddingHorizontal: 1,
    borderBottomWidth: 1,
    flexDirection: "row",
    position: "relative",
  },
  text: {
    alignSelf: "center",
    fontWeight: 400,
    // fontSize:12,
    fontFamily: "josefin-sans",
  },
  completed: { textDecorationLine: "line-through", color: "#D1D2DA" },
});
