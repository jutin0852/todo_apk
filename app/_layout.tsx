import { ConvexProvider, ConvexReactClient } from "convex/react";
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { ThemeProvider } from "../context/ThemeContext";
import { useFonts } from "expo-font";
import "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});
export default function _Layout() {
  const [loaded, error] = useFonts({
    "josefin-sans": require("../assets/fonts/JosefinSans-SemiBold.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <ConvexProvider client={convex}>
        <GestureHandlerRootView >
          <ThemeProvider>
            <Stack screenOptions={{}}>
              <Stack.Screen
                name="index"
                options={{ title: "TODO", headerShown: false }}
              />
            </Stack>
          </ThemeProvider>
        </GestureHandlerRootView>
      </ConvexProvider>
    </>
  );
}
