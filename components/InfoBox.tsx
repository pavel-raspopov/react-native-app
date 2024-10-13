import { Text, TextInputProps, View } from "react-native";

export type InfoBoxProps = TextInputProps & {
  title?: string;
  subtitle?: string;
  containerStyles?: string;
  titleStyles?: string;
};

export default function InfoBox({
  title,
  subtitle,
  containerStyles,
  titleStyles,
}: InfoBoxProps) {
  return (
    <View className={containerStyles}>
      <Text
        className={`text-primary dark:text-white text-center font-psemibold ${titleStyles}`}
      >
        {title}
      </Text>
      <Text className="text-sm text-gray-600 dark:text-gray-100 text-center font-pregular">
        {subtitle}
      </Text>
    </View>
  );
}
