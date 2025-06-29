import type { Actions } from './$types';

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		const name = data.get('name');
		const email = data.get('email');
		const password = data.get('password');

		console.log(name, email, password);
	}
} satisfies Actions;
