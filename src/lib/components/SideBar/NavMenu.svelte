<script lang="ts">
	import BillsIcon from '../icons/BillsIcon.svelte';
	import BudgetsIcon from '../icons/BudgetsIcon.svelte';
	import OverviewIcon from '../icons/OverviewIcon.svelte';
	import PotsIcon from '../icons/PotsIcon.svelte';
	import TransactionsIcon from '../icons/TransactionsIcon.svelte';
	import NavItem from './NavItem.svelte';

	import { page } from '$app/state';

	const navItems = [
		{ title: 'Overview', Icon: OverviewIcon, href: '/app/overview' },
		{ title: 'Transactions', Icon: TransactionsIcon, href: '/app/transactions' },
		{ title: 'Budgets', Icon: BudgetsIcon, href: '/app/budgets' },
		{ title: 'Pots', Icon: PotsIcon, href: '/app/pots' },
		{ title: 'Recurring Bills', Icon: BillsIcon, href: '/app/recurring-bills' }
	];
</script>

<nav class="py-6 pr-6 transition-all group-[.minimized]/sidebar:pr-2">
	<ul class="space-y-1">
		{#each navItems as navItem (navItem.href)}
			<NavItem {...navItem} active={page.url.pathname === navItem.href} />
		{/each}
	</ul>
</nav>
