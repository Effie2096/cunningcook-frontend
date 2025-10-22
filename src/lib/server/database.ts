import { error } from "@sveltejs/kit";
import type { ServerLoadEvent } from "@sveltejs/kit";

export async function seedDB() {
	const response = await fetch("https://dummyjson.com/recipes");
	const responseBody = await response.json();
	const recipes = JSON.parse(JSON.stringify(responseBody)).recipes;
	const mappedRecipes = recipes.map((recipe) => {
		return {
			metadata: {
				name: recipe.name,
				image: recipe.image,
				servings: recipe.servings,
				tags: Object.values(recipe.tags).join(","),
				prepTime: recipe.prepTimeMinutes,
				cookTime: recipe.cookTimeMinutes,
				difficulty: recipe.difficulty,
				cuisine: recipe.cuisine,
				rating: recipe.rating,
				mealType: Object.values(recipe.mealType).join(","),
			},
			ingredients: Object.assign(
				{},
				...recipe.ingredients.map((i) => {
					return { [i]: "100g" };
				}),
			),
			method: recipe.instructions,
		};
	});

	// mappedRecipes.forEach((recipe) => {
	// 	createRecipe(recipe);
	// });

	// console.log(JSON.stringify(mapped));
}
async function createRecipe(recipe: Recipe): Promise<void> {
	const headers: Headers = new Headers();
	headers.set("Content-Type", "application/json");
	headers.set("Accept", "application/json");

	const request: RequestInfo = new Request("http://localhost:8080/v1/recipes", {
		method: "POST",
		headers: headers,
		body: JSON.stringify(recipe),
	});

	return fetch(request).then((res) => {
		console.log("got response:", res);
	});
}

export async function getRecipe(
	recipeId: string,
	event: ServerLoadEvent,
): Promise<Recipe> {
	const response = await event.fetch("/db/recipes/" + recipeId);

	if (!response.ok) error(response.status);

	const responseBody: Recipe = await response.json();

	return responseBody;
}
