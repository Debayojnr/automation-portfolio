<script>
	import { projects } from '$lib/data/projects.js';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import HeroArt from '$lib/components/HeroArt.svelte';
	import ProjectBand from '$lib/components/ProjectBand.svelte';

	const liveCount = projects.filter((p) => /live in production/i.test(p.status)).length;
</script>

<svelte:head>
	<title>Adebayo Samson, automation systems</title>
	<meta
		name="description"
		content="Automation systems built and running: property video narration, WhatsApp ordering, cold chain records, outbound lead generation, sales call logging."
	/>
</svelte:head>

<!--
	The page runs black, then light, then black. The hero and the
	footer are the dark bookends; the five project bands between them
	are light because the Make canvases behind them are light. That
	switch is deliberate rather than accidental.
-->
<div class="stage">
	<SiteHeader />

	<header class="wrap hero">
		<span class="mono kick">
			<span class="dot" aria-hidden="true"></span>
			{projects.length} systems built, {liveCount} live in production
		</span>
		<h1 class="display">
			Work that used to take all day. <span class="soft">Now it takes none.</span>
		</h1>
		<p class="sub">
			Automation built for real businesses. Property videos that narrate themselves, orders that take
			themselves, calls that log themselves.
		</p>
	</header>

	<div class="wrap art">
		<HeroArt />
	</div>

	<div class="wrap heading">
		<span class="mono label">The work</span>
		<h2 class="display">Five systems. Every one of them still running.</h2>
	</div>
</div>

<main>
	{#each projects as project (project.slug)}
		<ProjectBand {project} />
	{/each}
</main>

<SiteFooter />

<style>
	/* The spotlight: a violet cone from top centre, a white haze under
	   it, and a sparse starfield, all painted as plain gradients.
	   Deliberately not blend modes or blurred layers, which render
	   inconsistently on iOS and can wash the whole page white. */
	.stage {
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 65% 45% at 50% -5%, rgba(168, 85, 247, 0.22), transparent 70%),
			radial-gradient(ellipse 90% 55% at 50% 0%, rgba(255, 255, 255, 0.05), transparent 65%),
			radial-gradient(1px 1px at 18% 28%, rgba(255, 255, 255, 0.5), transparent),
			radial-gradient(1px 1px at 74% 16%, rgba(255, 255, 255, 0.35), transparent),
			radial-gradient(1px 1px at 44% 58%, rgba(255, 255, 255, 0.3), transparent),
			radial-gradient(1px 1px at 88% 44%, rgba(255, 255, 255, 0.4), transparent),
			var(--color-paper);
	}

	.hero {
		text-align: center;
		padding-top: clamp(3rem, 10vw, 5.5rem);
	}

	.kick {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--color-ink-soft);
		border: 1px solid var(--color-rule);
		border-radius: 99px;
		padding: 0.4rem 0.9rem;
		margin-bottom: 1.5rem;
	}
	.dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--color-ok);
		flex: none;
	}

	h1 {
		font-size: clamp(2.1rem, 8vw, 4.4rem);
		margin: 0 auto;
		max-width: 15ch;
	}
	/* Dropping the second half to grey lets the first line carry the
	   hit, and stops a long headline reading as one grey slab. */
	.soft { color: #4a4a54; }

	.sub {
		color: var(--color-ink-soft);
		max-width: 36ch;
		margin: 1.35rem auto 0;
		font-size: clamp(0.98rem, 3.4vw, 1.1rem);
	}
	@media (min-width: 768px) {
		.sub { max-width: 46ch; }
	}

	.art {
		margin-top: clamp(2.5rem, 7vw, 4rem);
		max-width: 58rem;
	}

	.heading {
		padding-top: clamp(3.5rem, 9vw, 6rem);
		padding-bottom: clamp(2.5rem, 6vw, 4rem);
	}
	.label {
		color: var(--color-ink-soft);
		display: block;
		margin-bottom: 0.7rem;
	}
	h2 {
		font-size: clamp(1.7rem, 5.5vw, 2.6rem);
		margin: 0;
		max-width: 18ch;
	}
</style>