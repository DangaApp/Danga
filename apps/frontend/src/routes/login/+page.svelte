<script lang="ts">
	import logo from '$lib/assets/wide_transparent.png';

	let loginError = false;
	let loginSuccess = false;

	let usernameTextFieldValue = '';
	let passwordTextFieldValue = '';

	const errorMessage = 'Incorrect username/password!';
	const successMessage = 'Login successful!';

	function onLoginClick() {
		if (usernameTextFieldValue.length < 1 || passwordTextFieldValue.length < 1) {
			loginError = true;
			loginSuccess = false;
		} else {
			loginError = false;
			loginSuccess = true;
		}
	}
</script>

<img alt="Danga Logo" src={logo} class="w-1/4" />
<div class="pt-5" />
<div class="form-control w-full max-w-xs">
	<p class="pb-1 text-center">Username</p>
	<input
		bind:value={usernameTextFieldValue}
		type="text"
		class="input input-bordered w-full max-w-xs text-center"
	/>
</div>
<div class="pt-5" />
<div class="form-control w-full max-w-xs">
	<p class="pb-1 text-center">Password</p>
	<input
		bind:value={passwordTextFieldValue}
		type="password"
		class="input input-bordered w-full max-w-xs text-center"
	/>
</div>
<div class="pt-5" />
<button class="btn" on:click={onLoginClick}>LOGIN</button>
<div class="pt-5" />
{#if loginError}
	<div class="alert alert-error shadow-lg w-2/12">
		<div class="m-auto">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="stroke-current flex-shrink-0 h-6 w-6"
				fill="none"
				viewBox="0 0 24 24"
				><path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
				/></svg
			>
			{errorMessage}
			<span />
		</div>
	</div>
{:else if loginSuccess}
	<div class="alert alert-success shadow-lg w-2/12">
		<div class="m-auto">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="stroke-current flex-shrink-0 h-6 w-6"
				fill="none"
				viewBox="0 0 24 24"
				><path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
				/></svg
			>
			<span>{successMessage}</span>
		</div>
	</div>
{/if}
