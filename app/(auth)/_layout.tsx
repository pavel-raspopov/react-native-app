import React from "react";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Text, View } from "react-native";

export default function AuthLayout() {
  const colorScheme = useColorScheme();

  return (
    <View>
      <Text>Auth</Text>
    </View>
  );
}
