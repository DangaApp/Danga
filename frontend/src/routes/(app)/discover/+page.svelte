<script lang="ts">
	import DiscoverMangaTile from '$lib/components/discoverMangaTile.svelte';
	import Backend from '$lib/utils/backend';

	let mangaCache: Array<any> = [];
	let cachedMangaPages: Array<number> = [];

	const pageSize = 50;
	let pageNumber = 1;
	let totalItems = 1;
	$: maxPages = Math.ceil(totalItems / pageSize);

	async function getMangaList(): Promise<Array<any>> {
		console.log(mangaCache);
		console.log(cachedMangaPages);
		if (cachedMangaPages.includes(pageNumber)) {
			return mangaCache.slice((pageNumber - 1) * pageSize, pageSize * pageNumber);
		}

		const loggedIn = await Backend.login('admin', 'danga');
		if (loggedIn) {
			const res = await Backend.getRequest('/manga/titles', {
				page: pageNumber,
				pageSize: pageSize
			});
			const mangas = res?.data;
			if (!mangas || !res) {
				return [];
			}
			totalItems = mangas.totalResults;
			mangaCache.push(...mangas.titles);
			cachedMangaPages.push(pageNumber);
			return mangas.titles;
		}
		return [];
	}

	let mangasPromise = getMangaList();

	function updatePageContent() {
		mangasPromise = getMangaList();
	}

	function onPageDownClick() {
		if (pageNumber > 1) {
			pageNumber--;
			updatePageContent();
		}
	}

	function onPageUpClick() {
		if (pageNumber < maxPages) {
			pageNumber++;
			updatePageContent();
		}
	}
</script>

<div class="navbar bg-base-200 sticky top-0 z-10">
	<div class="navbar-start" />
	<div class="navbar-end">
		<ul class="menu menu-horizontal mr-10">
			<li tabindex="0">
				<a>
					View
					<svg
						class="fill-current"
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" /></svg
					>
				</a>
				<ul class="p-2 bg-base-100">
					<li><a>Posters</a></li>
					<li><a>List</a></li>
				</ul>
			</li>
			<li tabindex="0">
				<a>
					Sort
					<svg
						class="fill-current"
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" /></svg
					>
				</a>
				<ul class="p-2 bg-base-100">
					<li><a>Title</a></li>
					<li><a>Release Date</a></li>
					<li><a>Etc</a></li>
				</ul>
			</li>
			<li tabindex="0">
				<a>
					Filter
					<svg
						class="fill-current"
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" /></svg
					>
				</a>
				<ul class="p-2 bg-base-100">
					<li><a>Submenu 1</a></li>
					<li><a>Submenu 2</a></li>
				</ul>
			</li>
		</ul>
	</div>
</div>

<div class="grid gap-y-4 autoGrid z-0 p-4">
	{#await mangasPromise}
		Loading...
	{:then mangaList}
		{#each mangaList as manga}
			<DiscoverMangaTile class="" {manga} />
		{/each}
	{/await}
</div>

<div class="flex flex-row justify-center bg-base-200">
	<div class="btn-group">
		<button class="btn btn-ghost" on:click={onPageDownClick}>«</button>
		<button class="btn btn-ghost pointer-events-none">Page {pageNumber}/{maxPages}</button>
		<button class="btn btn-ghost" on:click={onPageUpClick}>»</button>
	</div>
</div>
