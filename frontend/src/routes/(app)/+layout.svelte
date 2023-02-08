<script>
	import '../../app.css';

	import logo from '$lib/assets/square_transparent.png';
</script>

<div class="flex flex-col h-screen w-screen bg-gray-700">
	<div class="navbar bg-base-100 w-screen">
		<div class="flex-1">
			<label for="my-drawer" class="btn btn-square btn-ghost drawer-button lg:hidden"
				><svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block w-5 h-5 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h16"
					/></svg
				></label
			>
			<!-- <p class="normal-case text-xl pl-2">Danga</p> -->
			<img alt="Danga Logo" src={logo} class="h-16" />
		</div>
		<div class="flex-none gap-2">
			<div class="form-control">
				<input type="text" placeholder="Search" class="input input-bordered" />
			</div>
			<div class="dropdown dropdown-end">
				<label tabindex="0" class="btn btn-ghost btn-circle avatar">
					<svg
						class="h-8 w-8 text-white"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
						<circle cx="12" cy="7" r="4" /></svg
					>
				</label>
				<ul
					tabindex="0"
					class="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
				>
					<li><a>Logout</a></li>
				</ul>
			</div>
		</div>
	</div>

	<div class="drawer drawer-mobile">
		<input id="my-drawer" type="checkbox" class="drawer-toggle" />
		<div class="drawer-content items-center scrollbar-thin">
			<slot />
		</div>
		<div class="drawer-side">
			<label for="my-drawer" class="drawer-overlay" />
			<ul class="menu p-4 w-64 bg-base-300 text-base-content">
				<li><a href="/">My Manga</a></li>
				<li><a href="/discover">Discover</a></li>
				<li><a href="/downloads">Downloads</a></li>
				<li><a href="/settings">Settings</a></li>
				<li><a href="/system">System</a></li>
			</ul>
		</div>
	</div>
</div>
