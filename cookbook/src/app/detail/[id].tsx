import SafeAreaView from "@/components/SafeAreaView";
import { fetchRecipesDetail } from "@/services/recipes.services";
import { IRecipe } from "@/types/recipes.types";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [recipe, setRecipe] = useState<IRecipe | null>(null);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set(),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    const loadRecipe = async () => {
      setIsLoading(true);
      setError(null);
      setRecipe(null);
      setCheckedIngredients(new Set());

      try {
        const result = await fetchRecipesDetail(id);
        if (isActive) {
          setRecipe(result);
        }
      } catch (requestError) {
        if (isActive) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "We couldn't load this recipe. Please try again.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadRecipe();

    return () => {
      isActive = false;
    };
  }, [id, retryCount]);

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  if (isLoading) {
    return (
      <SafeAreaView
        className="flex-1 items-center justify-center bg-vista-white"
        edges={["top"]}
      >
        <ActivityIndicator size="large" color="#ab3500" />
        <Text className="mt-3 text-kabul">Loading recipe...</Text>
      </SafeAreaView>
    );
  }

  if (error || !recipe) {
    const message = error ?? "This recipe could not be found.";

    return (
      <SafeAreaView
        className="flex-1 items-center justify-center bg-vista-white px-6"
        edges={["top"]}
      >
        <FontAwesome name="exclamation-circle" size={36} color="#ab3500" />
        <Text className="mt-4 text-center text-lg font-semibold text-cod-gray">
          {error ? "Unable to load recipe" : "Recipe not found"}
        </Text>
        <Text className="mt-2 text-center text-kabul">{message}</Text>
        <View className="mt-5 flex-row gap-3">
          {error ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setRetryCount((count) => count + 1)}
              className="rounded-xl bg-burning-orange px-5 py-3"
            >
              <Text className="font-semibold text-white">Try again</Text>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            className="rounded-xl border border-cavern-pink px-5 py-3"
          >
            <Text className="font-semibold text-cod-gray">Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const ingredients = recipe.ingredients ?? [];
  const instructions = recipe.instructions ?? [];

  return (
    <SafeAreaView className="flex-1 bg-vista-white" edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className="relative">
          {recipe.thumbnail ? (
            <Image
              source={{ uri: recipe.thumbnail }}
              className="h-[340px] w-full bg-ebb"
              resizeMode="cover"
              accessibilityLabel={`${recipe.name} recipe`}
            />
          ) : (
            <View className="h-[340px] w-full items-center justify-center bg-ebb">
              <FontAwesome name="cutlery" size={40} color="#594139" />
            </View>
          )}
          <View className="absolute left-4 top-4">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-black/50"
            >
              <FontAwesome name="chevron-left" size={18} color="white" />
            </Pressable>
          </View>
        </View>

        <View className="px-5 pt-5">
          <Text className="text-2xl font-bold text-cod-gray">
            {recipe.name}
          </Text>
          <Text className="mt-2 text-sm leading-5 text-kabul">
            {recipe.description}
          </Text>

          <View className="mt-5 flex-row flex-wrap gap-2">
            <View className="flex-row items-center gap-2 rounded-xl border border-ebb bg-white px-3 py-2.5">
              <FontAwesome name="star" size={15} color="#e89b25" />
              <Text className="text-sm font-semibold text-cod-gray">
                {recipe.rating ?? "—"}
              </Text>
            </View>
            <View className="flex-row items-center gap-2 rounded-xl border border-ebb bg-white px-3 py-2.5">
              <FontAwesome name="clock-o" size={15} color="#594139" />
              <Text className="text-sm font-semibold text-cod-gray">
                {recipe.prepTimeMinutes ?? "—"} min
              </Text>
            </View>
            <View className="flex-row items-center gap-2 rounded-xl border border-ebb bg-white px-3 py-2.5">
              <FontAwesome name="bolt" size={15} color="#e89b25" />
              <Text className="text-sm font-semibold text-cod-gray">
                {recipe.calorie ?? "—"} Cal
              </Text>
            </View>
          </View>

          <View className="mt-7">
            <Text className="text-lg font-semibold text-cod-gray">
              Ingredients
            </Text>
            <View className="mt-3 border-b border-ebb" />
            {ingredients.length ? (
              ingredients.map((ingredient, index) => {
                const isChecked = checkedIngredients.has(index);

                return (
                  <Pressable
                    key={`${index}-${ingredient}`}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isChecked }}
                    onPress={() => toggleIngredient(index)}
                    className="min-h-12 flex-row items-center gap-3 py-2"
                  >
                    <View
                      className={`h-6 w-6 items-center justify-center rounded-md border ${
                        isChecked
                          ? "border-burning-orange bg-burning-orange"
                          : "border-kabul bg-transparent"
                      }`}
                    >
                      {isChecked ? (
                        <FontAwesome name="check" size={13} color="white" />
                      ) : null}
                    </View>
                    <Text
                      className={`flex-1 text-sm ${
                        isChecked ? "text-kabul line-through" : "text-cod-gray"
                      }`}
                    >
                      {ingredient}
                    </Text>
                  </Pressable>
                );
              })
            ) : (
              <Text className="py-4 text-sm text-kabul">
                Ingredient list unavailable.
              </Text>
            )}
          </View>

          <View className="mt-5 rounded-2xl border border-ebb bg-white p-4">
            <Text className="text-base font-semibold text-cod-gray">
              Nutrition per serving
            </Text>
            <View className="mt-4 flex-row gap-2">
              {[
                { label: "Protein", value: recipe.protein },
                { label: "Carbs", value: recipe.carbs },
                { label: "Fats", value: recipe.fats },
              ].map(({ label, value }) => (
                <View
                  key={label}
                  className="flex-1 items-center rounded-xl bg-vista-white px-2 py-3"
                >
                  <Text className="text-xs text-kabul">{label}</Text>
                  <Text className="mt-1 text-base font-semibold text-cod-gray">
                    {value ?? "—"}g
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mt-7">
            <Text className="text-lg font-semibold text-cod-gray">
              Instructions
            </Text>
            {instructions.length ? (
              <View className="mt-3 gap-2.5">
                {instructions.map((instruction, index) => (
                  <View
                    key={`${index}-${instruction}`}
                    className="flex-row items-start gap-3 rounded-xl border border-ebb bg-white p-4"
                  >
                    <Text className="font-semibold text-burning-orange">
                      {index + 1}.
                    </Text>
                    <Text className="flex-1 text-sm leading-5 text-cod-gray">
                      {instruction}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text className="mt-3 text-sm text-kabul">
                Instructions unavailable.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
