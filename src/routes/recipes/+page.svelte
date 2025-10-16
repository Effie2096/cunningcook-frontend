<script lang="ts">
	import type { PageProps } from "./$types";
	import { goto } from "$app/navigation";

	let { data }: PageProps = $props();

	goto(`/recipes/${data.recipe_summaries[0].id}`);
</script>
