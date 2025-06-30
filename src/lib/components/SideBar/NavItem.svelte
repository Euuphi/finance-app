<script lang="ts">
	import type { Component } from 'svelte';

	let {
		active = false,
		title,
		href,
		Icon
	}: { active: boolean; title: string; href: string; Icon: Component } = $props();
</script>

<li class="group" class:active>
	<a
		class="text-grey-300 group-[.active]:text-grey-900 group-[.active]:bg-beige-100 group-[.active]:border-green px-7d5 block rounded-r-xl border-l-4 border-transparent py-4 transition-all group-[.minimized]/sidebar:px-6"
		{href}
	>
		<div
			class="flex items-center gap-5 transition-all delay-0 duration-[50ms] group-[.minimized]/sidebar:gap-0 group-[.minimized]/sidebar:delay-150"
		>
			<span class="[&_svg]:fill-grey-300 group-[.active]:[&_svg]:fill-green transition-all">
				<Icon />
			</span>
			<span
				class="heading-3 inline-block w-44 min-w-0 overflow-hidden transition-all duration-150 group-[.minimized]/sidebar:w-0 group-[.minimized]/sidebar:delay-0"
				>{title}</span
			>
		</div>
	</a>
</li>
