import { redirect } from '@sveltejs/kit';

export function load({ cookies }) {
	const token = cookies.get('sessionid');

	if (token) {
		return {};
	} else {
		redirect(303, '/');
	}
}
