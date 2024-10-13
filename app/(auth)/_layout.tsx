import React from "react";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function AuthLayout() {
  const colorScheme = useColorScheme();

  return (
    <>
      <Stack>
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="sign-up" options={{ headerShown: false }} />
      </Stack>

      <StatusBar
        backgroundColor={colorScheme === "dark" ? "#161622" : "#FFA001"}
        style={colorScheme === "dark" ? "dark" : "light"}
      />
    </>
  );
}
