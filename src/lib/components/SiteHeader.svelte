<script>
	import Icon from '$lib/components/Icon.svelte';

	// A floating pill rather than a full width bar. The page opens on
	// artwork, and a solid bar across the top would cut the top off it.
	let { crumb = '' } = $props();
</script>

<nav>
	<div class="wrap row">
		<div class="pill">
			<a class="brand" href="/">
				<span class="mark"><Icon name="flow" size="1.05rem" /></span>
				Samson
			</a>
			<span class="sep"></span>
			<span class="mono status">
				<Icon name="live" size="0.5rem" />
				{crumb || '5 systems'}
			</span>
		</div>
	</div>
</nav>

<style>
	nav { position: relative; z-index: 5; padding-top: 1.25rem; }
	.row { display: flex; justify-content: center; }
	.pill {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		border: 1px solid var(--color-rule);
		border-radius: 99px;
		background: rgba(11, 11, 14, 0.8);
		backdrop-filter: blur(10px);
		padding: 0.5rem 1.1rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: -0.02em;
	}
	.mark { color: var(--color-violet); display: flex; }
	.sep { width: 1px; height: 1rem; background: var(--color-rule); }
	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--color-ok);
	}
</style>