<script lang="ts">
	import "@picocss/pico/css/pico.pink.min.css";
	import "../app.css";
	import favicon from "$lib/assets/favicon.svg";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	<ul>
		<li>
			<a href="/">Home</a>
		</li>
		<li>
			<a href="/recipes">Recipes</a>
		</li>
	</ul>
</nav>

{@render children?.()}

<style>
	nav {
		position: sticky;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		top: 0;
	}
</style>
