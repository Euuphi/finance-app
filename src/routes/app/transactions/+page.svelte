<h1 class="heading-1 mb-[2.625rem]">Transactions</h1>

<div class="rounded-xl bg-white p-8">
	<div>
		<form method="POST">
			<div class="flex justify-between">
				<input
					class="border-beige-500 rounded-lg border px-5 py-3"
					type="text"
					placeholder="Search"
				/>
				<div class="flex gap-6">
					<div>
						<label class="text-grey-500 mr-2" for="sortBy">Sort by</label>
						<select class="border-beige-500 rounded-lg border px-5 py-3" name="sortBy">
							<option value="latest">Latest</option>
							<option value="name">Name</option>
							<option value="amount">Amount</option>
						</select>
					</div>
					<div>
						<label class="text-grey-500 mr-2" for="category">Category</label>
						<select class="border-beige-500 rounded-lg border px-5 py-3" name="sortBy">
							<option value="all">All Transactions</option>
							<option value="date">Date</option>
							<option value="amount">Amount</option>
						</select>
					</div>
				</div>
			</div>
		</form>
	</div>
</div>
