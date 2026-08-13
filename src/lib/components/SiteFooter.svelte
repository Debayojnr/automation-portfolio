<script>
	import Icon from '$lib/components/Icon.svelte';

	// EDIT THESE. They are the only contact details on the site.
	const links = [
		{ label: 'Email', icon: 'mail', href: 'mailto:adebayosam234@gmail.com' },
		{
			label: 'LinkedIn',
			icon: 'linkedin',
			href: 'https://www.linkedin.com/in/adebayo-newsong-2196b3310'
		}
	];
</script>

<footer>
	<div class="wrap inner">
		<p class="pitch display">Need one of these running in your business?</p>
		<nav>
			{#each links as link}
				<a class="mono" href={link.href}>
					<Icon name={link.icon} size="0.95rem" />
					{link.label}
				</a>
			{/each}
		</nav>
	</div>
</footer>

<style>
	/* The footer sits under the light bands, so it carries the page
	   back to black and closes the sandwich the hero opened. */
	footer {
		background: var(--color-paper);
		border-top: 1px solid var(--color-rule);
		padding: 3.5rem 0 4rem;
	}
	.inner {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}
	@media (min-width: 640px) {
		.inner { flex-direction: row; justify-content: space-between; align-items: center; }
	}
	.pitch {
		font-size: clamp(1.3rem, 4vw, 2rem);
		margin: 0;
		max-width: 20ch;
	}
	nav { display: flex; gap: 1.5rem; }
	nav a {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--color-ink-soft);
		text-decoration: none;
		border-bottom: 1px solid var(--color-rule);
		padding-bottom: 0.15rem;
	}
	nav a:hover { color: var(--color-wire); border-color: var(--color-wire); }
</style>