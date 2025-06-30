<script lang="ts">
	import NavMenu from './NavMenu.svelte';

	let minimized = $state(false);

	function toggleMinimized() {
		minimized = !minimized;
	}
</script>

<div
	class="bg-grey-900 group/sidebar text-grey-300 min-w-[18.75rem] rounded-r-2xl transition-all [&.minimized]:min-w-[5.25rem]"
	class:minimized
>
	<div class="flex h-full flex-col justify-between pb-10">
		<div>
			<div class="relative px-8 py-10">
				<img
					class="invisible absolute cursor-none opacity-0 delay-150 group-[.minimized]/sidebar:visible group-[.minimized]/sidebar:cursor-auto group-[.minimized]/sidebar:opacity-100"
					src="/assets/images/logo-small.svg"
					alt="Finance Logo Small"
				/>
				<img
					class="absolute h-[1.375rem] w-[7.625rem] object-cover object-left transition-all group-[.minimized]/sidebar:w-0"
					src="/assets/images/logo-large.svg"
					alt="Finance Logo"
				/>
			</div>
			<NavMenu />
		</div>
		<button
			class="px-7d5 text-grey-300 cursor-pointer rounded-r-xl border-l-4 border-transparent py-4 group-[.minimized]/sidebar:px-6"
			title={minimized ? 'Expand Menu' : 'Minimize Menu'}
			onclick={toggleMinimized}
		>
			<div
				class="flex h-14 items-center gap-5 transition-all delay-0 duration-[50ms] group-[.minimized]/sidebar:gap-0 group-[.minimized]/sidebar:delay-150"
			>
				<svg
					class="fill-grey-300 transition-all duration-200 group-[.minimized]/sidebar:rotate-180"
					height="20"
					viewBox="0 0 20 20"
					width="20"
					xmlns="http://www.w3.org/2000/svg"
					><path
						d="m14.0001 5.26002v8.99998c0 .1989-.079.3897-.2197.5304-.1406.1406-.3314.2196-.5303.2196h-2.25v3.75c.0001.1484-.0438.2936-.1262.417-.0824.1235-.1996.2197-.3367.2765s-.288.0717-.4336.0427c-.14554-.029-.27923-.1005-.38412-.2056l-9.000003-9c-.069733-.0696-.125052-.1523-.162795-.2434-.037743-.09102-.05717-.18862-.05717-.28718s.019427-.19615.05717-.2872.093062-.17377.162795-.24342l9.000003-9.000004c.10489-.105009.23858-.1765346.38412-.2055224.1456-.02898777.2965-.0141343.4336.0426801.1371.0568143.2543.1530353.3367.2764803s.1263.268565.1262.416987v3.749999h2.25c.1989 0 .3897.07902.5303.21967.1407.14065.2197.33142.2197.53033zm2.25-.75c-.1989 0-.3897.07902-.5303.21967-.1407.14065-.2197.33142-.2197.53033v8.99998c0 .1989.079.3897.2197.5304.1406.1406.3314.2196.5303.2196s.3897-.079.5303-.2196c.1407-.1407.2197-.3315.2197-.5304v-8.99998c0-.19891-.079-.38968-.2197-.53033-.1406-.14065-.3314-.21967-.5303-.21967zm3 0c-.1989 0-.3897.07902-.5303.21967-.1407.14065-.2197.33142-.2197.53033v8.99998c0 .1989.079.3897.2197.5304.1406.1406.3314.2196.5303.2196s.3897-.079.5303-.2196c.1407-.1407.2197-.3315.2197-.5304v-8.99998c0-.19891-.079-.38968-.2197-.53033-.1406-.14065-.3314-.21967-.5303-.21967z"
					/></svg
				>
				<span
					class="heading-3 inline-block w-44 min-w-0 overflow-hidden text-left whitespace-nowrap transition-all duration-150 group-[.minimized]/sidebar:w-0 group-[.minimized]/sidebar:delay-0"
					>Minimize Menu</span
				>
			</div>
		</button>
	</div>
</div>
