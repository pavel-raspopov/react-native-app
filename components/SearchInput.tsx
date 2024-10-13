import {
  Alert,
  Image,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { useState } from "react";
import { icons } from "../constants";
import { router, usePathname } from "expo-router";
import { useColorScheme } from "@/hooks/useColorScheme";

export type SearchInputProps = TextInputProps & {
  initialQuery?: string | string[];
};

export default function SearchInput({ initialQuery }: SearchInputProps) {
  const [query, setQuery] = useState(initialQuery || "");
  const pathname = usePathname();
  const colorScheme = useColorScheme();

  return (
    <View className="border-2 border-gray-600 dark:border-black-200 w-full h-16 px-4 bg-amber-500 dark:bg-black-100 rounded-2xl focus:border-fuchsia-700 dark:focus:border-secondary items-center flex-row space-x-4">
      <TextInput
        className="flex-1 text-primary dark:text-white font-pregular text-base mt-0.5"
        value={query.toString()}
        placeholder="Search for a video topic"
        placeholderTextColor={colorScheme === "dark" ? "#CDCDE0" : "#161622"}
        onChangeText={(e) => setQuery(e)}
      />
      <TouchableOpacity
        onPress={() => {
          if (!query)
            return Alert.alert(
              "Missing query",
              "Please input something to search results across database",
            );

          if (pathname.startsWith("/search")) {
            router.setParams({ query: query.toString() });
          } else {
            router.push(`/search/${query}`);
          }
        }}
      >
        <Image source={icons.search} className="w-5 h-5" resizeMode="contain" />
      </TouchableOpacity>
    </View>
  );
}
