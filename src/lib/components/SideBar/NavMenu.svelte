<script>
	import BillsIcon from '../icons/BillsIcon.svelte';
	import BudgetsIcon from '../icons/BudgetsIcon.svelte';
	import OverviewIcon from '../icons/OverviewIcon.svelte';
	import PotsIcon from '../icons/PotsIcon.svelte';
	import TransactionsIcon from '../icons/TransactionsIcon.svelte';
	import NavItem from './NavItem.svelte';
</script>

<nav class="py-6 pr-6 transition-all group-[.minimized]/sidebar:pr-2">
	<ul class="space-y-1">
		<NavItem active title="Overview" Icon={OverviewIcon} href="/app/overview" />
		<NavItem title="Transactions" Icon={TransactionsIcon} href="/app/transactions" />
		<NavItem title="Budgets" Icon={BudgetsIcon} href="/app/budgets" />
		<NavItem title="Pots" Icon={PotsIcon} href="/app/pots" />
		<NavItem title="Bills" Icon={BillsIcon} href="/app/bills" />
	</ul>
</nav>
