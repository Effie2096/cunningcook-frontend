import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (event) => {
	const response = await event.fetch("/db/recipes/" + event.params.recipeid);

	if (!response.ok) error(response.status);

	const responseBody = await response.json();

	return { recipe: responseBody };
};
