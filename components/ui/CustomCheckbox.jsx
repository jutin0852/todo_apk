import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../contants/theme";
import { useTheme } from "../../context/ThemeContext";

export const CustomCheckbox = ({ checked, onChange }) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onChange}
      activeOpacity={0.7}
    >
      {checked ? (
        <LinearGradient colors={["#55DDFF", "#C058F3"]} style={styles.gradient}>
          <FontAwesome name="check" size={11} color="white" />
        </LinearGradient>
      ) : (
        <View style={[styles.checkmark, { borderColor: theme.radioBorder }]}>
          {/* Empty when unchecked */}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradient: {
    width: 20,
    height: 20,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    // borderWidth: 1,
    width: "15%",
    marginLeft: 5,
  },

  checkmark: {
    borderWidth: 2,
    height: 20,
    width: 20,
    borderRadius: 15,
  },
});
