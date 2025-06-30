<script lang="ts">
	let { dark = false, title, amount }: { dark?: boolean; title: string; amount: number } = $props();
</script>

<div class={['grow rounded-2xl p-6', dark ? 'bg-grey-900 text-white' : 'text-grey-900 bg-white']}>
	<h1 class="heading-4 mb-3">{title}</h1>
	<p class="heading-1">${amount}</p>
</div>
