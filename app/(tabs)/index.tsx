import { View } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import { ThemedText } from "@/components/ThemedText";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ThemedText className="text-5xl font-pblack" type="title">
        pavel hello!
      </ThemedText>
      <HelloWave />
    </View>
  );
}
