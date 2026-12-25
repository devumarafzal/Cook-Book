import SafeAreaView from "@/components/SafeAreaView";
import { fetchAllRecipes } from "@/services/recipes.services";
import { IRecipe } from "@/types/recipes.types";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useRouter } from "expo-router";
import HorizontalCard from "@/components/home/HorizontalCard";
import VerticalCard from "@/components/home/VerticalCard";

export default function HomeScreen() {
  const router = useRouter()
  const [allRecipes, setAllRecipes] = useState<IRecipe[]>([]);

  const handleGetAllRecpies = async () => {
    const response = await fetchAllRecipes();
    setAllRecipes(response?.allRecipes || []);
  };

  const handleNavigation = (id: string) => {
    router.push({ pathname: "/detail/[id]", params: { id } });
  }

  useEffect(() => {
    handleGetAllRecpies();
    // console.log(allRecipes[0]);
  }, []);
  if (allRecipes.length === 0) {
    return null;
  }

  return (
    <SafeAreaView className="h-full p-4 bg-vista-white" edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="relative">
          <Image
            source={{ uri: allRecipes[4].thumbnail }}
            className="w-full h-75 rounded-lg"
          />
          <View className="h-full opacity-20 rounded-lg w-full bg-black absolute"></View>
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.85)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 8,
            }}
          />
          <View className="absolute top-[3.8rem] left-4 flex items-start">
            <View className="flex flex-row gap-2">
              <View className="flex flex-row gap-1 items-center bg-ebb py-1 px-3 rounded-full">
              <FontAwesome name="clock-o" color="black" size={16} />
                <Text className="text-cod-gray text-[12px] font-medium">
                    {allRecipes[4].prepTimeMinutes} min
                </Text>
              </View>
              <View className="flex flex-row gap-1 items-center bg-ebb py-1 px-3 rounded-full">
              <FontAwesome name="star" color="gold" size={16} />
                <Text className="text-cod-gray text-[12px] font-medium">
                    {allRecipes[4].rating}
                </Text>
              </View>
            </View>

            <Text className="text-white text-[1.7rem] font-bold mt-3">{allRecipes[4].name}</Text>
            <Text className="text-white text-base mt-1">{allRecipes[4].description}</Text>
            <Pressable 
            onPress={()=>{handleNavigation(String(allRecipes[4].id))}}
            className="mt-5 bg-burning-orange rounded-lg px-4 py-3">
              <Text className="text-white text-[.875rem] font-semibold"> View Recipe</Text>
            </Pressable>
          </View>
        </View>

        <View className="mt-6">
            <Text className="text-cod-gray font-semibold text-[1.25rem] ">Trending Now</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
              gap: 18, 
            }}>
              {allRecipes.map((items)=> {
                return <HorizontalCard key={items.id} recipe={items} />
              })}
            </ScrollView>
        </View>
        <View className="mt-6">
            <Text className="text-cod-gray font-semibold text-[1.25rem] mb-4">All Recipes</Text>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{
              gap: 18, 
            }}>
              {allRecipes.map((items)=> {
                return <VerticalCard key={items.id} recipe={items} />
              })}
            </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
