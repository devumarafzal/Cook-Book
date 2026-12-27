import { IAddToFavourite, IRecipe } from "@/types/recipes.types";
import { convertKeysToCamelCase } from "@/utils/app.utils";
import { BASE_URL } from "@/utils/constants";

const fetchAllRecipes = async () => {
  try {
    const url = `${BASE_URL}/all-recipes`;
    const response = await fetch(url);
    const data = await response.json();
    const parsedData = convertKeysToCamelCase(data);

    return parsedData;
  } catch (error) {
    console.log("Error while fetching all recipes", error);
  }
};

const FetchAddToFavourites = async (requestPayload: IAddToFavourite) => {
  try {
    const url = `${BASE_URL}/add-to-fav`;
    const { userId, recipeId, title, image, cookTime, servings, description } =
      requestPayload || {};
    const payload = {
      userId,
      recipeId,
      title,
      image,
      cookTime,
      servings,
      description,
    };
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(
        `Failed to add favourite (${response.status}): ${errorBody}`,
      );
    }

    return await response.json();
  } catch (error) {
    console.log("Error while adding to  favourites", error);
    throw error;
  }
};

const fetchUserFavouriteRecipes = async (userId: string) => {
  try {
    const url = `${BASE_URL}/favourites/${userId}`;
    const response = await fetch(url);
    const data = await response.json();
    const parsedData = convertKeysToCamelCase(data);

    return parsedData;
  } catch (error) {
    console.log("Error while fetching user favourite recipes", error);
  }
};

const fetchRecipesDetail = async (recipeId: string): Promise<IRecipe | null> => {
  const url = `${BASE_URL}/detail/${recipeId}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Recipe request failed (${response.status}).`);
  }

  const data: unknown = await response.json();
  const parsedData = convertKeysToCamelCase(data);

  if (
    typeof parsedData !== "object" ||
    parsedData === null ||
    !("recipeDetail" in parsedData) ||
    !Array.isArray(parsedData.recipeDetail)
  ) {
    throw new Error("The server returned an invalid recipe response.");
  }

  return (parsedData.recipeDetail[0] as IRecipe | undefined) ?? null;
};

const fetchDeleteFavourites = async (userId: string, recipeId: number) => {
  try {
    const url = `${BASE_URL}/delete-favourites/${userId}/${Number(recipeId)}`;
    const response = await fetch(url, {
      method: "DELETE",
    });
    const responseBody = await response.text();

    if (!response.ok) {
      throw new Error(
        `Failed to delete favourite (${response.status}): ${responseBody}`,
      );
    }

    return responseBody
      ? convertKeysToCamelCase(JSON.parse(responseBody))
      : null;
  } catch (error) {
    console.log("Error while fetching deleting recipe", error);
    throw error;
  }
};

export {
  fetchAllRecipes,
  FetchAddToFavourites,
  fetchUserFavouriteRecipes,
  fetchRecipesDetail,
  fetchDeleteFavourites
};
