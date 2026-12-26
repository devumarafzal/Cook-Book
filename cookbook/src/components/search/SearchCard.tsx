import { IAddToFavourite, IRecipe } from "@/types/recipes.types";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

type SearchCardProps = {
  recipe: IRecipe;
  onFavourite?: (recipe: IAddToFavourite) => void;
};

const SearchCard = ({ recipe, onFavourite }: SearchCardProps) => {
  const router = useRouter();

  const handleNavigation = () => {
    router.push({
      pathname: "/detail/[id]",
      params: { id: String(recipe.id) },
    });
  };

  const handleFavourite = () => {
    onFavourite?.({
      recipeId: recipe.id,
      title: recipe.name,
      image: recipe.thumbnail,
      cookTime: `${recipe.prepTimeMinutes}m`,
      servings: String(recipe.servings),
      description: recipe.description,
    });
  };

  const description =
    recipe.description.length > 52
      ? `${recipe.description.slice(0, 52)}...`
      : recipe.description;

  return (
    <Pressable
      className="overflow-hidden rounded-2xl shadow-lg bg-white"
      onPress={handleNavigation}
    >
      <View className="relative h-59.5 w-full overflow-hidden">
        <Image
          source={{ uri: recipe.thumbnail }}
          className="h-full w-full"
          resizeMode="cover"
        />

        <View className="absolute left-3 top-3 flex-row items-center gap-2">
          <View className="h-8 flex-row items-center rounded-full bg-white px-2.5 shadow-sm">
            <FontAwesome name="clock-o" color="#594139" size={14} />
            <Text className="ml-1 text-xs font-semibold text-kabul">
              {recipe.prepTimeMinutes}m
            </Text>
          </View>

          <View className="h-8 flex-row items-center rounded-full bg-white px-2.5 shadow-sm">
            <FontAwesome name="star" color="#f2a93b" size={13} />
            <Text className="ml-1 text-xs font-semibold text-kabul">
              {recipe.rating}
            </Text>
          </View>
        </View>

        <Pressable
          className="absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
          onPress={(event) => {
            event.stopPropagation();
            handleFavourite();
          }}
        >
          <FontAwesome name="heart-o" color="#594139" size={18} />
        </Pressable>
      </View>

      <View className="gap-1 px-3 py-3">
        <Text
          numberOfLines={1}
          className="text-base font-semibold text-cod-gray"
        >
          {recipe.name}
        </Text>
        <Text numberOfLines={2} className="text-sm leading-5 text-kabul">
          {description}
        </Text>
      </View>
    </Pressable>
  );
};

export default SearchCard;
