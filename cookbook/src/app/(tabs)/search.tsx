import SafeAreaView from "@/components/SafeAreaView";
import SearchCard from "@/components/search/SearchCard";
import {
  FetchAddToFavourites,
  fetchAllRecipes,
} from "@/services/recipes.services";
import { IAddToFavourite, IRecipe } from "@/types/recipes.types";
import { useUser } from "@clerk/expo";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, ScrollView, Alert } from "react-native";

const Search = () => {
  const { user } = useUser();

  const [searchValue, setSearchValue] = useState("");
  const [allRecipes, setAllRecipes] = useState<IRecipe[]>([]);

  const handleAddToFavourites = async (recipe: IAddToFavourite) => {
    if (!user) {
      return;
    }
    try {
      await FetchAddToFavourites({ userId: user.id, ...recipe });
      Alert.alert("Added to favourite successfully.")
    } catch (error) {
      console.log("Failed to add to favourites.", error);
    }
  };

  const filteredRecipes = useMemo(() => {
    const search = searchValue.trim().toLocaleLowerCase();
    if (!search) return allRecipes;

    return allRecipes.filter((recipe) =>
      recipe.name.toLocaleLowerCase().includes(search),
    );
  }, [searchValue, allRecipes]);

  useEffect(() => {
    fetchAllRecipes()
      .then((response) => {
        setAllRecipes(response?.allRecipes ?? []);
      })
      .catch((error) => {
        console.log("Failed to fetch all recipes.", error);
      });
  }, []);
  return (
    <SafeAreaView className="flex-1 h-full p-4 bg-vista-white" edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={"handled"}
      >
        <View className="relative">
          <TextInput
            className="h-12 bg-global-sand pl-12 rounded-lg"
            placeholder="Search Recipes..."
            placeholderTextColor={"grey"}
            value={searchValue}
            onChangeText={setSearchValue}
          />
          <FontAwesome
            name="search"
            color="grey"
            size={22}
            style={{ position: "absolute", top: 8, left: 12 }}
          />
        </View>

        <View className="mt-4 gap-4 pb-4">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <SearchCard
                recipe={recipe}
                key={recipe.id}
                onFavourite={handleAddToFavourites}
              />
            ))
          ) : (
            <Text className="text-kabul mt-10 text-base text-center">
              No recipe found
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Search;
