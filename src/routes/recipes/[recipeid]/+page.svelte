<script lang="ts">
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	let recipe: Recipe = $derived(data.recipe);
</script>

<h1>{recipe.metadata.name}</h1>

<div class="recipe">
	<div class="recipe-head">
		<div class="recipe-image">
			<img src={recipe.metadata.image} alt="" />
		</div>
		<div class="metadata">
			<table>
				<tbody>
					{#each Object.entries(recipe.metadata).filter(([key, _value]) => key != "name" && key != "image") as [key, value]}
						<tr>
							<th scope="row"
								>{key
									.split(/(?<![A-Z])(?=[A-Z])/)
									.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
									.join(" ")}:</th
							>
							{#if key == "tags" || key == "mealType"}
								<td>
									<div class="tags">
										{#each value.split(",") as tag}
											<mark class="recipe-tag">{tag}</mark>
										{/each}
									</div>
								</td>
							{:else}
								<td>{value}</td>
							{/if}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<a class="recipe-edit-button" href="/recipes/{recipe.id}/edit"> Edit </a>
	</div>
	<h2>Ingredients</h2>
	<div class="ingredients">
		<table>
			<tbody>
				{#each Object.entries(recipe.ingredients) as [key, value]}
					<tr>
						<th scope="row">{key}</th>
						<td>
							{value}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<h2>Steps</h2>
	<div class="method">
		<ol>
			{#each recipe.method as step}
				<li class="method-step"><span>{step}</span></li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.recipe {
		height: 100vh;
		overflow-y: auto;
		position: sticky;
		top: 0;
		width: 100%;
		overflow-x: visible;
	}
	h2 {
		padding-top: 2rem;
		line-height: 3rem;
		text-transform: uppercase;
	}
	.recipe-head {
		display: grid;
		grid-template-columns: 1fr 2fr;
	}
	.recipe-image img {
		max-width: 100%;
		max-height: 400px;
		width: auto;
		height: auto;
	}

	.recipe-edit-button {
		text-decoration: none;
		background-color: rgb(46 90 163);
		text-align: center;
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
	}

	.metadata table {
		table-layout: fixed;
		width: 100%;
		border-collapse: separate;
		border-spacing: 0.8rem 0.2rem;
	}

	.metadata tr {
		line-height: 0.8rem;
		padding: 0.3rem;
	}

	.metadata tr th {
		background-color: var(--pico-secondary-background);
		color: var(--pico-secondary-inverse);
		width: 10rem;
		text-align: right;
		border-bottom: none;
		border-radius: 0.3rem;
	}

	.metadata .tags {
		display: flex;
		flex-wrap: wrap;
		width: 100%;
	}

	.metadata .recipe-tag {
		border-radius: 5px;
		line-height: 1.4em;
		padding-bottom: 0.2rem;
		padding-left: 0.5rem;
		padding-right: 0.5rem;
		margin-bottom: 0.2em;
		text-wrap-mode: nowrap;
		margin-right: 0.5rem;
		text-align: center;
		user-select: none;
	}

	.method {
		width: 100%;
	}

	.method ol {
		list-style-position: outside;
	}

	.method .method-step {
		line-height: 1.5rem;
		width: 100%;
		padding: 0rem 1rem;

		margin: 0.5rem;

		text-align: justify;
		text-justify: inter-word;
	}

	.method .method-step span {
		position: relative;
		width: 100%;
	}
</style>
