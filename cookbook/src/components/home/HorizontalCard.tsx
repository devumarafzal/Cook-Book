import { IRecipe } from "@/types/recipes.types";
import { useRouter } from "expo-router";
import { View, Text, Pressable, Image } from "react-native";
import FontAwesome from "@react-native-vector-icons/fontawesome";

const HorizontalCard = ({ recipe }: { recipe: IRecipe }) => {
  const router = useRouter();
  const handleNavigation = (id: string) => {
    router.push({ pathname: "/detail/[id]", params: { id } });
  };
  return (
    <Pressable
      className="relative mt-4 rounded-xl overflow-hidden bg-white border border-cavern-pink"
      onPress={() => handleNavigation(String(recipe.id))}
    >
      <Image source={{ uri: recipe.thumbnail }} className="w-59.5 h-59.5" />

      <View className="flex flex-row gap-1 items-center bg-white py-1 px-3 rounded-lg absolute opacity-90 right-3 top-3">

        <FontAwesome name="star" color="gold" size={16} />
        <Text
          className="text-cod-gray text-[0.75 rem]
            font-medium"
        >
          {recipe.rating}
        </Text>
      </View>

      <View className="p-3 gap-1">
        <Text
          className="font-semibold text-base
    text-cod-gray"
        >
          {recipe.name}
        </Text>
        <View className="flex flex-row items-center gap-2">
          <View className="flex flex-row gap-1 items-center">
            <FontAwesome name="clock-o" color="black" size={16} />
            <Text className="font-medium text-sm text-kabul">
              {recipe.prepTimeMinutes}m
            </Text>
          </View>
          <View
            className="h-1.5 w-1.5 bg-kabul opacity-80
      rounded-full"
          ></View>
          <View className="flex flex-row gap-1 items-center">
            <FontAwesome name="bolt" color="black" size={16} />
            <Text className="font-medium text-sm text-kabul">
              {recipe.calorie}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default HorizontalCard;
