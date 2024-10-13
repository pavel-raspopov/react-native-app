import { Image, Text, TextProps, View } from "react-native";
import { images } from "@/constants";
import { CustomButton } from "@/components/CustomButton";
import { router } from "expo-router";

export type EmptyStateProps = TextProps & {
  title?: string;
  subtitle?: string;
};

export default function EmptyState({ title, subtitle }: EmptyStateProps) {
  return (
    <View className="justify-center items-center px-4">
      <Image
        source={images.empty}
        className="w-[270px] h-[215px]"
        resizeMode="contain"
      />
      <Text className="text-xl text-center font-psemibold text-primary dark:text-white mt-2">
        {title}
      </Text>
      <Text className="font-pmedium text-sm text-gray-600 dark:text-gray-100">
        {subtitle}
      </Text>

      <CustomButton
        title="Create video"
        handlePress={() => router.push("/create")}
        containerStyles="w-full my-5"
      />
    </View>
  );
}
