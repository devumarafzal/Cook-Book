import SafeAreaView from "@/components/SafeAreaView";
import {
  fetchDeleteFavourites,
  fetchUserFavouriteRecipes,
} from "@/services/recipes.services";
import { IAddToFavourite } from "@/types/recipes.types";
import { useUser } from "@clerk/expo";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { View, Text, Alert, ActivityIndicator, ScrollView, Pressable, Image } from "react-native";

const Favourites = () => {
  const router = useRouter();
  const [favouritesList, setFavouritesList] = useState<IAddToFavourite[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useUser();

  const handleFetchFavouritesRecipes = useCallback(async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      const favourites = await fetchUserFavouriteRecipes(user.id);
      setFavouritesList(favourites || []);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const handleDeleteFavourites = async (id: number) => {
    if (!user) {
      return null;
    }
    try {
      await fetchDeleteFavourites(user.id, id);
      setFavouritesList((current) =>
        current.filter((recipe) => recipe.recipeId !== id),
      );
    } catch {
      Alert.alert("Error while deleting");
    }

    handleFetchFavouritesRecipes();
  };

  const handleNavigation = (id: string) => {
    router.push({
      pathname: "/detail/[id]",
      params: { id },
    });
  };
  useFocusEffect(
    useCallback(() => {
      handleFetchFavouritesRecipes();
    }, [handleFetchFavouritesRecipes]),
  );

  if (isLoading) {
    return (
      <SafeAreaView className="h-full items-center justify-center bg-vista-white" edges={["top"]}>
        <ActivityIndicator color="#ab3500" />
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView className="h-full p-4 bg-vista-white" edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="font-bold text-[2rem] text-cod-gray">Favourites</Text>
        <Text className="mt-2 text-kabul">
          {favouritesList.length}{" "}
          {favouritesList.length === 1 ? "recipe" : "recipes"} saved for your next culinary adventure.
        </Text>

        <View className="pb-24 mt-6 gap-5">
          {favouritesList.map((recipe) => (
            <Pressable
              key={recipe.recipeId}
              className="overflow-hidden rounded-2xl bg-white"
              style={{
                shadowColor: "#594139",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 5,
                elevation: 3,
              }}
              onPress={() => handleNavigation(String(recipe.recipeId))}
            >
              <View className="relative h-[270px] w-full">
                <Image
                  source={{ uri: recipe.image }}
                  className="h-full w-full"
                  resizeMode="cover"
                />

                <View className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white">
                  <FontAwesome name="heart" color="#b93b40" size={18} />
                </View>

                <Pressable
                  className="absolute top-16 right-3 h-10 w-10 items-center justify-center rounded-full bg-white"
                  onPress={(event) => {
                    event.stopPropagation();
                    handleDeleteFavourites(recipe.recipeId);
                  }}
                >
                  <FontAwesome name="trash" color="#594139" size={17} />
                </Pressable>
              </View>

              <View className="px-3 py-3">
                <Text numberOfLines={1} className="text-base font-bold text-cod-gray">
                  {recipe.title}
                </Text>
                <Text numberOfLines={2} className="mt-1 text-sm leading-5 text-kabul">
                  {recipe.description}
                </Text>
              </View>
            </Pressable>
          ))}

          {favouritesList.length === 0 && (
            <Text className="mt-10 text-center text-base text-kabul">
              No favourite recipes yet.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Favourites;
