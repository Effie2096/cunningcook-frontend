interface Recipe {
	id: string | null;
	metadata: Record<string, string>;
	ingredients: Record<string, string>;
	method: string[];
}
