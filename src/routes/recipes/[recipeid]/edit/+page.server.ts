import { error } from "@sveltejs/kit";
import * as db from "$lib/server/database";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (event) => {
	const recipe = await db.getRecipe(event.params.recipeid, event);

	if (!recipe.ok) error(404, recipe.error.message);

	return {
		recipe: recipe.getOrNull(),
	};
};

export const actions = {
	default: async (event) => {
		// const data = await event.request.formData();
	},
};
