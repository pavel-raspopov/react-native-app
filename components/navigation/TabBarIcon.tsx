// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/

import { Image, Text, View } from "react-native";
import { TabBarIconProps } from "@/components/navigation/TabBarIcon.type";

export function TabBarIcon({ icon, color, name, focused }: TabBarIconProps) {
  return (
    <View className="items-center justify-center gap-2">
      <Image
        source={icon}
        resizeMode="contain"
        tintColor={color}
        className="w-6 h-6"
      />
      <Text
        className={`${focused ? "font-psemibold" : "font-pregular"} text-xs text-white`}
        style={{ color }}
      >
        {name}
      </Text>
    </View>
  );
}
