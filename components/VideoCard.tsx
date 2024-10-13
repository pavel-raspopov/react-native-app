import {
  Image,
  ImageProps,
  Text,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { Models } from "react-native-appwrite";
import { icons } from "@/constants";
import { useState } from "react";
import { ResizeMode, Video } from "expo-av";

export type VideoType = Models.Document & {
  title: string;
  thumbnail: string;
  video: string;
  creator: {
    username: string;
    avatar: string;
  };
};

export type VideoCardProps = ImageProps & {
  video?: VideoType;
};

export default function VideoCard({ video }: VideoCardProps) {
  const [play, setPlay] = useState(false);

  return (
    <View className="flex-col items-center px-4 mb-14">
      <View className="flex-row gap-3 items-start">
        <View className="justify-center items-center flex-row flex-1">
          <View className="w-[46px] h-[46px] rounded-lg border border-primary dark:border-secondary justify-center items-center p-0.5">
            <Image
              source={{ uri: video?.creator.avatar }}
              className="w-full h-full rounded-lg"
              resizeMode="cover"
            />
          </View>

          <View className="justify-center flex-1 ml-3 gap-y-1">
            <Text
              className="text-primary dark:text-white font-psemibold text-sm"
              numberOfLines={1}
            >
              {video?.title}
            </Text>
            <Text
              className="text-xs text-gray-600 dark:text-gray-100 font-pregular"
              numberOfLines={1}
            >
              {video?.creator.username}
            </Text>
          </View>
        </View>

        <View className="pt-2">
          <Image source={icons.menu} className="w-5 h-5" resizeMode="contain" />
        </View>
      </View>

      {play ? (
        <Video
          source={{ uri: video?.video ?? "" }}
          className="w-full h-60 rounded-xl mt-3"
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          shouldPlay
          onPlaybackStatusUpdate={(playbackStatus) => {
            if (!playbackStatus.isLoaded) {
              if (playbackStatus.error) {
                console.log(
                  `Encountered a fatal error during playback: ${playbackStatus.error}`,
                );
              }
            } else {
              if (playbackStatus.didJustFinish && !playbackStatus.isLooping) {
                setPlay(false);
              }
            }
          }}
        />
      ) : (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setPlay(true)}
          className="w-full h-60 rounded-xl mt-3 relative justify-center items-center"
        >
          <Image
            source={{ uri: video?.thumbnail }}
            className="w-full h-full rounded-xl mt-3"
            resizeMode="cover"
          />
          <Image
            source={icons.play}
            className="w-12 h-12 absolute"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}
