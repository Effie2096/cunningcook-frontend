import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async (event) => {
	const response = await event.fetch("/db/recipes");
	const responseBody = await response.json();

	const recipe_summaries = Object.values(
		responseBody.map((recipe: Recipe) => ({
			id: recipe.id,
			title: recipe.metadata.name,
		})),
	).sort((a, b) => {
		return a.title < b.title ? -1 : a.title > b.title ? 1 : 0;
	});

	return { recipe_summaries: recipe_summaries };
};
