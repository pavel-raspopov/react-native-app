import {
  Image,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { useState } from "react";
import { icons } from "../constants";
import { useColorScheme } from "@/hooks/useColorScheme";

export type FormFieldProps = TextInputProps & {
  handleChangeText?: (e: any) => void;
  title?: string;
  otherStyles?: string;
};

export default function FormField({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles,
  ...props
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const colorScheme = useColorScheme();

  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <Text className="text-base text-gray-600 dark:text-gray-100 font-pmedium">
        {title}
      </Text>
      <View className="border-2 border-gray-600 dark:border-black-200 w-full h-16 px-4 bg-amber-500 dark:bg-black-100 rounded-2xl focus:border-fuchsia-700 dark:focus:border-secondary items-center flex-row">
        <TextInput
          className="flex-1 text-primary dark:text-white font-psemibold text-base"
          value={value}
          placeholder={placeholder}
          placeholderTextColor={colorScheme === "dark" ? "#7b7b8b" : "#161622"}
          onChangeText={handleChangeText}
          secureTextEntry={title === "Password" && !showPassword}
        />
        {title === "Password" && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={!showPassword ? icons.eye : icons.eyeHide}
              className="w-6 h-6"
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
