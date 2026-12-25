import { IRecipe } from "@/types/recipes.types";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useRouter } from "expo-router";
import { View, Text, Pressable, Image } from "react-native";

const VerticalCard = ({ recipe }: { recipe: IRecipe }) => {
  const router = useRouter();
  const handleNavigation = (id: string) => {
    router.push({ pathname: "/detail/[id]", params: { id } });
  };
  return (
    <Pressable
      className="flex flex-row gap-2 items-center border border-cavern-pink rounded-2xl bg-white"
      onPress={() => handleNavigation(String(recipe.id))}
    >
      <Image
        source={{ uri: recipe.thumbnail }}
        className="w-24 h-24 rounded-lg"
      />

      <View className="flex">
        <Text className="text-cod-gray text-lg font-medium">{recipe.name}</Text>
        <Text className="text-kabul">
          {recipe.description.length > 30
            ? recipe.description.slice(0, 30) + "..."
            : recipe.description}
        </Text>

        <View className="gap-3 mt-3">
          <View className="flex flex-row items-center gap-2">
            <View className="flex flex-row gap-1 items-center">
              <FontAwesome name="clock-o" color="black" size={16} />
              <Text className="font-medium text-sm text-kabul">
                {recipe.prepTimeMinutes}m
              </Text>
            </View>
            
            <View className="flex flex-row gap-1 items-center">
              <FontAwesome name="pie-chart" color="black" size={16} />
              <Text className="font-medium text-sm text-kabul">
                {recipe.servings} Servings
              </Text>
            </View>

            <View className="flex flex-row gap-1 items-center">
              <FontAwesome name="star" color="gold" size={16} />
              <Text className="font-medium text-sm text-kabul">
                {recipe.rating}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default VerticalCard;
