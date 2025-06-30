<script lang="ts">
	let { children } = $props();
</script>

<div class="bg-beige-100 flex h-screen">
	<div class="bg-grey-900 absolute top-0 w-full p-6 lg:hidden">
		<img class="mx-auto w-32" src="/assets/images/logo-large.svg" alt="Logo" />
	</div>
	<div class="m-5 hidden w-xl lg:block">
		<div
			class="bg-grey-900 h-full rounded-xl bg-[url('/assets/images/sidebar.png')] bg-cover bg-top-left"
		>
			<div class="flex h-full flex-col justify-between p-10 text-white">
				<img class="w-32" src="/assets/images/logo-large.svg" alt="Logo" />
				<div>
					<h1 class="heading-1 mb-6">Keep track of your money and save for your future</h1>
					<p>
						Personal finance app puts you in control of your spending. Track transactions, set
						budgets, and add to savings pots easily.
					</p>
				</div>
			</div>
		</div>
	</div>
	<div class="flex w-full items-center justify-center px-6 md:px-12">
		<div class="w-full rounded-xl bg-white p-8 max-lg:max-w-xl">
			{@render children()}
		</div>
	</div>
</div>
