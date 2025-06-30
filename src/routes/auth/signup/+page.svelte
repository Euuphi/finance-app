<script lang="ts">
	import SignupForm from '$lib/components/SignupForm.svelte';
</script>

<h1 class="heading-1 text-grey900 mb-8">Sign Up</h1>
<SignupForm />
<p class="text-grey-500 mt-8">
	<span class="mr-2">Already have an account?</span>
	<a class="text-grey-900 font-bold underline hover:no-underline" href="/auth/login">Login</a>
</p>
