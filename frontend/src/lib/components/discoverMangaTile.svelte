<script lang="ts">
	let cl: string;
	export { cl as class };
	export let manga: any = null;
</script>

<a href="/">
	<div class="card card-compact w-40 bg-base-100 shadow-xl {cl}">
		<figure>
			<img
				src={manga != null
					? manga.mainCover.imageSource.proxyUrl
					: 'http://192.168.1.4:4040/image/https://mangadex.org/covers/7c47b216-41d1-4ad0-8d22-2749fabfb604/032901f1-5c13-494f-82e3-f41d27b583db.png.512.jpg'}
				alt={manga != null ? manga.mainCover.description : 'PLACEHOLDER'}
			/>
		</figure>
		<div class="card-body">
			<p>{manga != null ? manga.title : "Can't be friends with girls"}</p>
		</div>
	</div>
</a>
