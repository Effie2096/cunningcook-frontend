import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

import * as db from "$lib/server/database";

export const load: PageServerLoad = async (event) => {
	const recipe = await db.getRecipe(event.params.recipeid, event);

	return {
		recipe: recipe,
	};
};
