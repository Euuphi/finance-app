import type { Actions } from './$types';

export const actions = {
	default: async ({ request }) => {
		const data = request.formData();

		console.log(data);
	}
} satisfies Actions;
