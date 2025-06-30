<script lang="ts">
	import SideBar from '$lib/components/SideBar/SideBar.svelte';

	let { children } = $props();
</script>

<div class="bg-beige-100 flex min-h-screen">
	<SideBar />
	<div class="bg-beige-100 w-full px-4 py-8 md:p-10">{@render children()}</div>
</div>
