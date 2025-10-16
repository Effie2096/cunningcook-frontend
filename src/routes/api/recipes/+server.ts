import { error, json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async (event) => {
	event.setHeaders({
		"Content-Type": "application/json",
		Accept: "application/json",
		"Cache-Control": "max-age=60",
	});

	const response = await event.fetch("/db/recipes");

	if (!response.ok) error(response.status);

	const responseBody = await response.json();

	return json(responseBody);
};
