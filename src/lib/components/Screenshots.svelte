<script>
	// Screenshots live in /static/screenshots/ and are named in
	// projects.js.
	//
	// There is a second guard you get for free: the prerenderer treats a
	// missing image as a broken link and fails the build. So a filename
	// typo or a screenshot you meant to add and forgot cannot reach
	// production silently, it stops the deploy instead. Placeholder files
	// ship in the repo so the build passes before you have swapped in the
	// real ones.
	//
	// The :else branch below only fires for a project with an empty
	// screenshots array. Delete it before this goes public.
	let { shots = [], title = '' } = $props();
</script>

{#if shots.length}
	<div class="grid">
		{#each shots as shot}
			<figure>
				<img src="/screenshots/{shot.src}" alt={shot.caption || title} loading="lazy" />
				{#if shot.caption}<figcaption class="mono">{shot.caption}</figcaption>{/if}
			</figure>
		{/each}
	</div>
	
	<p class="slot mono">Screenshots pending</p>
{/if}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
		gap: 1.25rem;
	}
	figure {
		margin: 0;
	}
	img {
		width: 100%;
		height: auto;
		display: block;
		border: 1px solid var(--color-rule);
		background: var(--color-paper-deep);
	}
	figcaption {
		margin-top: 0.5rem;
		color: var(--color-ink-soft);
	}
	.slot {
		color: var(--color-ink-soft);
		border: 1px dashed var(--color-rule);
		padding: 2rem 1.25rem;
		text-align: center;
		margin: 0;
	}
</style>
