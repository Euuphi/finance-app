<script lang="ts">
	import LoginForm from '$lib/components/LoginForm.svelte';
</script>

<h1 class="heading-1 text-grey-900 mb-8">Login</h1>
<LoginForm />
<p class="text-grey-500 mt-8">
	<span class="mr-2">Need to create an account?</span>
	<a class="text-grey-900 font-bold underline hover:no-underline" href="/auth/signup">Sign Up</a>
</p>
