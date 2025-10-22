<script>
	let { data, children } = $props();
	let recipes = Object.values(data.recipe_summaries).sort((a, b) => {
		return a.title < b.title ? -1 : a.title > b.title ? 1 : 0;
	});
</script>

<div class="recipes">
	<aside>
		<h4>Recipes ({recipes.length})</h4>
		<nav>
			{#each recipes as recipe}
				<div class="recipe-button">
					<a href="/recipes/{recipe.id}">
						<div class="recipe-link">
							{recipe.title}
						</div>
					</a>
				</div>
			{/each}
		</nav>
	</aside>
	<main>
		{@render children?.()}
	</main>
</div>

<style>
	.recipes {
		display: grid;
		gap: 2rem;
		grid-template-columns: 30ch 80ch;
		margin-top: 2rem;
		height: 100%;
	}
	aside {
		height: 100vh;
		overflow-y: auto;
		position: sticky;
		top: 0;
		border-right: 1px solid #ddd;
	}
	.recipe-button {
		width: 96%;
		border-color: var(--pico-primary-border);
		border-width: var(--pico-border-width);
		border-radius: 0.2em;
		border-style: solid;
		margin: 0.1rem;
		padding-left: 0.5rem;
	}
	.recipe-button a {
		text-decoration: none;
	}
	.recipe-link {
	}
</style>
