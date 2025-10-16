interface Recipe {
	id: String;
	metadata: Record<string, String>;
	ingredients: Record<string, String>;
	method: Array<String>;
}
