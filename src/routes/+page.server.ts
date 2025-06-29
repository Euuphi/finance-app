import { redirect } from '@sveltejs/kit';

export function load({ cookies }) {
	const sessionId = cookies.get('sessionid');

	if (sessionId) {
		console.log('Session ID found: ', sessionId);
		redirect(303, '/app');
	} else {
		console.log('No session ID found');
		redirect(307, '/auth/login');
	}
}
