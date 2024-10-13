import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchInput from "@/components/SearchInput";
import EmptyState from "@/components/EmptyState";
import { useEffect } from "react";
import { searchPosts } from "@/lib/appwrite";
import useAppwrite from "@/lib/useAppwrite";
import VideoCard, { VideoType } from "@/components/VideoCard";
import { useLocalSearchParams } from "expo-router";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function SearchScreen() {
  const { query } = useLocalSearchParams();
  const {
    data: posts,
    refetch,
    isLoading: isSearchLoading,
  } = useAppwrite(() => searchPosts(query.toString()));
  const colorScheme = useColorScheme();

  useEffect(() => {
    refetch();
  }, [query]);
  return (
    <SafeAreaView className="bg-orange-100 dark:bg-primary h-full">
      {isSearchLoading ? (
        <ActivityIndicator
          className="w-full h-full flex-1 justify-center items-center"
          size="large"
          color={colorScheme === "dark" ? "#FFA001" : "#161622"}
        />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.$id}
          renderItem={({ item }) => (
            <VideoCard
              video={item as VideoType}
              className="text-3xl text-primary dark:text-white"
            />
          )}
          ListHeaderComponent={() => (
            <View className="my-6 px-4">
              <Text className="font-pmedium text-sm text-gray-600 dark:text-gray-100">
                Search Results
              </Text>

              <Text className="text-2xl font-psemibold text-primary dark:text-white">
                {query}
              </Text>

              <View className="mt-6 mb-8">
                <SearchInput initialQuery={query} />
              </View>
            </View>
          )}
          ListEmptyComponent={() => (
            <EmptyState
              title="No Videos Found"
              subtitle="No videos found for this search query"
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}
