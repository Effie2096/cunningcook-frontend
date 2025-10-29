<script lang="ts">
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	const recipe: Recipe = $derived(data.recipe);
</script>

<form action="POST">
	<input type="text" name="yo-mama" value={recipe.metadata.name} />
	<table>
		<tbody>
			{#each Object.entries(recipe.metadata) as [key, value]}
				<tr>
					<th scope="row">{key}</th>
					<td>
						<input type="text" name={key} {value} />
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<table>
		<tbody>
			{#each Object.entries(recipe.ingredients) as [key, value]}
				<tr>
					<td>
						<input type="text" name="ingredient-name" value={key} />
					</td>
					<td>
						<input type="text" name="ingredient-quantity" {value} />
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</form>
