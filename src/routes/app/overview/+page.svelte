<script lang="ts">
	import IncomeOverviewCard from '$lib/components/IncomeOverviewCard.svelte';

	interface Transaction {
		name: string;
		image: string;
		amount: number;
		date: string;
	}

	interface Budget {
		name: string;
		amount: number;
		color: string;
	}

	const transactions: Transaction[] = [
		{
			name: 'Emma Richardson',
			image: '/assets/images/avatars/emma-richardson.jpg',
			amount: 75.5,
			date: '19 Aug 2024'
		},
		{
			name: 'Savory Bites Bistro',
			image: '/assets/images/avatars/savory-bites-bistro.jpg',
			amount: -55.5,
			date: '18 Aug 2024'
		},
		{
			name: 'Daniel Carter',
			image: '/assets/images/avatars/daniel-carter.jpg',
			amount: -42.3,
			date: '19 Aug 2024'
		},
		{
			name: 'Sun Park',
			image: '/assets/images/avatars/sun-park.jpg',
			amount: 120.0,
			date: '19 Aug 2024'
		},
		{
			name: 'Urban Services Hub',
			image: '/assets/images/avatars/urban-services-hub.jpg',
			amount: -65.0,
			date: '19 Aug 2024'
		}
	];

	const budgets = [
		{
			name: 'Entertainment',
			amount: 50,
			color: 'green'
		},
		{
			name: 'Bills',
			amount: 750,
			color: 'cyan'
		},
		{
			name: 'Dining Out',
			amount: 75,
			color: 'yellow'
		},
		{
			name: 'Personal Care',
			amount: 100,
			color: 'navy'
		}
	];

	function generatePieChartGradient(): string {
		let gradient = '';
		let total = 0;
		let circle = 0;

		budgets.forEach((item) => {
			total += item.amount;
		});
		budgets.forEach((item, index) => {
			let percentageOfTotal = parseFloat(Math.round((item.amount * 100) / total).toFixed(2));
			gradient += `var(--color-${item.color}) ${circle}%, `;
			circle += percentageOfTotal;
			gradient += `var(--color-${item.color}) ${circle}%${index !== budgets.length - 1 ? ', ' : ''} `;
		});

		return gradient;
	}
</script>

<h1 class="heading-1 mb-[2.625rem]">Overview</h1>
<div class="flex gap-8">
	<IncomeOverviewCard dark title="Current Balance" amount={4836.0} />
	<IncomeOverviewCard title="Income" amount={3814.25} />
	<IncomeOverviewCard title="Expenses" amount={1700.5} />
</div>
<div class="my-8 grid grid-cols-[10fr_7fr] gap-6">
	<div>
		<div class="mb-6 rounded-xl bg-white p-8">
			<div class="mb-5 flex items-center justify-between">
				<h2 class="heading-2">Pots</h2>
				{@render seeDetails('/app/pots')}
			</div>
			<div class="grid grid-cols-2 gap-5">
				<div class="bg-beige-100 flex items-center gap-4 rounded-xl px-4 py-5">
					<svg
						class="fill-green"
						height="36"
						viewBox="0 0 28 36"
						width="28"
						xmlns="http://www.w3.org/2000/svg"
						><path
							d="m22.4375 5.8875v-2.8875c0-.58016-.2305-1.13656-.6407-1.5468-.4102-.41023-.9666-.6407-1.5468-.6407h-12.5c-.58016 0-1.13656.23047-1.5468.6407-.41023.41024-.6407.96664-.6407 1.5468v2.8875c-1.39375.22446-2.66214.93755-3.57823 2.01165-.91608 1.07411-1.420065 2.43915-1.42177 3.85085v17.5c0 1.5747.62556 3.0849 1.73905 4.1984 1.1135 1.1135 2.62373 1.7391 4.19845 1.7391h15c1.5747 0 3.0849-.6256 4.1984-1.7391s1.7391-2.6237 1.7391-4.1984v-17.5c-.0017-1.4117-.5057-2.77674-1.4218-3.85085-.9161-1.0741-2.1845-1.78719-3.5782-2.01165zm-1.875-2.8875v2.8125h-3.125v-3.125h2.8125c.0829 0 .1624.03292.221.09153.0586.0586.0915.13809.0915.22097zm-8.125 2.8125v-3.125h3.125v3.125zm-4.6875-3.125h2.8125v3.125h-3.125v-2.8125c0-.08288.03292-.16237.09153-.22097.0586-.05861.13809-.09153.22097-.09153zm17.8125 26.5625c0 .5335-.1051 1.0618-.3092 1.5547-.2042.4928-.5034.9407-.8807 1.3179-.3772.3773-.8251.6765-1.3179.8807-.4929.2041-1.0212.3092-1.5547.3092h-15c-.53349 0-1.06177-.1051-1.55465-.3092-.49289-.2042-.94073-.5034-1.31797-.8807-.37724-.3772-.67648-.8251-.88064-1.3179-.20416-.4929-.30924-1.0212-.30924-1.5547v-17.5c0-1.0774.42801-2.11075 1.18988-2.87262s1.79518-1.18988 2.87262-1.18988h15c1.0774 0 2.1108.42801 2.8726 1.18988.7619.76187 1.1899 1.79522 1.1899 2.87262zm-6.875-6.25c0 .9117-.3622 1.786-1.0068 2.4307-.6447.6446-1.519 1.0068-2.4307 1.0068h-.3125v1.5625c0 .2486-.0988.4871-.2746.6629s-.4143.2746-.6629.2746-.4871-.0988-.6629-.2746-.2746-.4143-.2746-.6629v-1.5625h-1.5625c-.2486 0-.4871-.0988-.6629-.2746s-.2746-.4143-.2746-.6629.0988-.4871.2746-.6629.4143-.2746.6629-.2746h3.75c.4144 0 .8118-.1646 1.1049-.4576.293-.2931.4576-.6905.4576-1.1049s-.1646-.8118-.4576-1.1049c-.2931-.293-.6905-.4576-1.1049-.4576h-2.5c-.9117 0-1.786-.3622-2.4307-1.0068-.64464-.6447-1.0068-1.519-1.0068-2.4307s.36216-1.786 1.0068-2.4307c.6447-.6446 1.519-1.0068 2.4307-1.0068h.3125v-1.5625c0-.2486.0988-.4871.2746-.6629s.4143-.2746.6629-.2746.4871.0988.6629.2746.2746.4143.2746.6629v1.5625h1.5625c.2486 0 .4871.0988.6629.2746s.2746.4143.2746.6629-.0988.4871-.2746.6629-.4143.2746-.6629.2746h-3.75c-.4144 0-.8118.1646-1.1049.4576-.293.2931-.4576.6905-.4576 1.1049s.1646.8118.4576 1.1049c.2931.293.6905.4576 1.1049.4576h2.5c.9117 0 1.786.3622 2.4307 1.0068.6446.6447 1.0068 1.519 1.0068 2.4307z"
						/></svg
					>
					<div>
						<p class="heading-4 text-grey-500 mb-3">Total Saved</p>
						<p class="text-grey-900 heading-1">$850</p>
					</div>
				</div>
				<div class="grid grid-cols-2 grid-rows-2 gap-4">
					<div class="relative px-5">
						<div class="bg-green absolute top-0 left-0 h-full w-1 rounded-full"></div>
						<div>
							<h3 class="text-grey-500 mb-1">Savings</h3>
							<p class="heading-4 font-bold">$159</p>
						</div>
					</div>
					<div class="relative px-5">
						<div class="bg-cyan absolute top-0 left-0 h-full w-1 rounded-full"></div>
						<div>
							<h3 class="text-grey-500 mb-1">Gift</h3>
							<p class="heading-4 font-bold">$40</p>
						</div>
					</div>
					<div class="relative px-5">
						<div class="bg-navy absolute top-0 left-0 h-full w-1 rounded-full"></div>
						<div>
							<h3 class="text-grey-500 mb-1">Concert Ticket</h3>
							<p class="heading-4 font-bold">$110</p>
						</div>
					</div>
					<div class="relative px-5">
						<div class="bg-yellow absolute top-0 left-0 h-full w-1 rounded-full"></div>
						<div>
							<h3 class="text-grey-500 mb-1">New Laptop</h3>
							<p class="heading-4 font-bold">$10</p>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="rounded-xl bg-white p-8 pb-3">
			<div class="mb-3 flex items-center justify-between">
				<h2 class="heading-2">Transactions</h2>
				{@render seeDetails('/app/transactions')}
			</div>
			<div>
				{#each transactions as transaction}
					{@render transactionCard(transaction)}
				{/each}
			</div>
		</div>
	</div>
	<div>
		<div class="mb-6 rounded-xl bg-white p-8">
			<div class="mb-14 flex items-center justify-between">
				<h2 class="heading-2">Budgets</h2>
				{@render seeDetails('/app/budgets')}
			</div>
			<div class="flex gap-5">
				<div class="relative flex h-60 w-60 items-center justify-center">
					<div
						class="bg-transparent-white relative z-10 flex h-[11.75rem] w-[11.75rem] items-center justify-center rounded-full"
					>
						<div
							class="flex h-[88%] w-[88%] flex-col items-center justify-center rounded-full bg-white"
						>
							<p class="heading-1 text-grey-900 mb-2">$338</p>
							<p class="text-grey-500 heading-5">of $975 limit</p>
						</div>
					</div>
					<div
						class="absolute inset-0 h-full w-full rounded-full"
						style:background-image={`conic-gradient(${generatePieChartGradient()})`}
					></div>
				</div>
				<div class="space-y-4">
					{#each budgets as item}
						<div class="relative px-5">
							<div
								class="bg-green absolute top-0 left-0 h-full w-1 rounded-full"
								class:bg-green={item.color === 'green'}
								class:bg-cyan={item.color === 'cyan'}
								class:bg-yellow={item.color === 'yellow'}
								class:bg-navy={item.color === 'navy'}
							></div>
							<div>
								<h3 class="text-grey-500 mb-1">{item.name}</h3>
								<p class="heading-4 font-bold">${item.amount}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
		<div class="rounded-xl bg-white p-8">
			<div class="mb-8 flex items-center justify-between">
				<h2 class="heading-2">Recurring Bills</h2>
				{@render seeDetails('/app/recurring-bills')}
			</div>
			<div class="space-y-3">
				<div
					class="bg-beige-100 border-green flex items-center justify-between rounded-lg border-l-4 px-4 py-5"
				>
					<h3 class="heading-4 text-grey-500">Paid Bills</h3>
					<p class="heading-4 text-grey-900 font-bold">$190.00</p>
				</div>
				<div
					class="bg-beige-100 border-yellow flex items-center justify-between rounded-lg border-l-4 px-4 py-5"
				>
					<h3 class="heading-4 text-grey-500">Total Upcoming</h3>
					<p class="heading-4 text-grey-900 font-bold">$194.98</p>
				</div>
				<div
					class="bg-beige-100 border-cyan flex items-center justify-between rounded-lg border-l-4 px-4 py-5"
				>
					<h3 class="heading-4 text-grey-500">Due Soon</h3>
					<p class="heading-4 text-grey-900 font-bold">$59.98</p>
				</div>
			</div>
		</div>
	</div>
</div>

{#snippet seeDetails(href: string)}
	<a class="text-grey-500 flex items-center gap-3" {href}
		><span class="heading-4">See Details</span>
		<svg
			class="h-2 fill-current"
			height="11"
			viewBox="0 0 6 11"
			width="6"
			xmlns="http://www.w3.org/2000/svg"
			><path
				d="m.853506.146465 5.000004 5.000005c.04648.04643.08336.10158.10853.16228.02516.06069.03811.12576.03811.19147 0 .0657-.01295.13077-.03811.19147-.02517.06069-.06205.11584-.10853.16228l-5.000004 5.00003c-.069927.07-.159054.1177-.256097.137-.097042.0193-.197637.0094-.289048-.0285-.091412-.0378-.16953-.102-.2244652-.1843-.0549354-.0823-.08421767-.179-.08413981-.278l-.00000043-9.999984c-.00007788-.098949.02920444-.195695.08413984-.277992.0549356-.082297.1330536-.1464431.2244646-.1843193.091412-.03787611.192007-.04777907.289049-.02845381.097042.01932521.186169.06700801.256097.13701411z"
			/></svg
		>
	</a>
{/snippet}

{#snippet transactionCard(t: Transaction)}
	<div
		class="border-grey-100 flex items-center justify-between gap-5 border-b py-5 last:border-none"
	>
		<div class="flex items-center gap-4">
			<img class="h-10 w-10 rounded-full" src={t.image} alt={t.name} />
			<h3 class="heading-4 font-bold">{t.name}</h3>
		</div>
		<div class="space-y-2 text-right">
			<p class={['heading-4 font-bold', t.amount > 0 ? 'text-green' : 'text-grey-900']}>
				{t.amount > 0 ? '+$' : '-$'}{Math.abs(t.amount).toFixed(2)}
			</p>
			<p class="heading-5 text-grey-500">{t.date}</p>
		</div>
	</div>
{/snippet}
