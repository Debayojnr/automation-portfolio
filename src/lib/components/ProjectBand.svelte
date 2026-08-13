<script>
	// A PROJECT BAND.
	//
	// Each system gets a full height band with its own Make canvas as
	// the background, at its real colour. The canvas is the artwork,
	// which is why there is no frame, no border and no title bar
	// anywhere in here. A framed screenshot reads as a card sitting on
	// the page; a background reads as the page itself.
	//
	// Because the canvases are light, the band is a light surface and
	// everything on it is ink rather than white. That is the reason
	// for the separate --color-band tokens.

	import Icon from '$lib/components/Icon.svelte';
	import { iconFor } from '$lib/data/icons.js';

	let { project } = $props();

	// Accent per system. This is presentation, not content, so it
	// lives here rather than in projects.js. Keyed by slug so adding
	// a project without an entry still renders, just untinted.
	const accents = {
		'property-video-voiceover': 'rgba(168,85,247,.42)',
		'whatsapp-ordering-bot': 'rgba(74,222,128,.34)',
		'cold-storage-records': 'rgba(56,189,248,.36)',
		'roger-outbound': 'rgba(132,204,22,.32)',
		'sales-call-logging': 'rgba(251,113,133,.34)'
	};

	const tint = $derived(accents[project.slug] ?? 'transparent');

	// The first screenshot is the band background. Cold storage has
	// two; the second still shows on its detail page.
	const shot = $derived(project.screenshots?.[0]?.src);

	// "Live in production" is the only status that earns green. Every
	// other project is something I built without a paying client on
	// it, and a visitor should be able to see that difference from
	// the outside rather than find out on a call.
	const isLive = $derived(/live in production/i.test(project.status));
</script>

<article class="band">
	{#if shot}
		<div class="bg" style="background-image:url(/screenshots/{shot})"></div>
	{/if}
	<div class="tint" style="background:linear-gradient(115deg, {tint}, transparent 62%)"></div>

	<div class="wrap">
		<div class="copy">
			<span class="mono client">{project.client}</span>
			<h3 class="display">{project.title}</h3>
			<p>{project.summary}</p>

			<span class="badge mono" class:live={isLive}>
				{#if isLive}<Icon name="live" size="0.5rem" />{/if}
				{project.status}
			</span>

			<ul class="tools">
				{#each project.tools as tool}
					{@const icon = iconFor(tool)}
					<li class="mono">
						<span style="color:{icon.colour}"><Icon name={icon.name} size="0.9rem" /></span>
						{tool}
					</li>
				{/each}
			</ul>

			<a class="go mono" href="/work/{project.slug}">
				Read the build
				<Icon name="out" size="0.75rem" />
			</a>
		</div>
	</div>
</article>

<style>
	.band {
		position: relative;
		min-height: clamp(30rem, 88vh, 46rem);
		display: flex;
		align-items: flex-end;
		overflow: hidden;
		isolation: isolate;
		background: var(--color-band);
		color: var(--color-band-ink);
	}

	.bg {
		position: absolute;
		inset: 0;
		z-index: -3;
		background-size: cover;
		background-position: center;
	}
	@media (min-width: 1100px) {
		.bg { background-position: center 42%; }
	}

	/* Two washes over the canvas. The first is a vertical gradient,
	   weakest at the top where the node graph should stay visible and
	   strongest at the bottom where the writing sits. The second is a
	   vignette that fades every edge to the same off white, so no band
	   has a visible border against the next one. */
	.band::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -2;
		background: linear-gradient(
			180deg,
			rgba(241, 241, 239, 0.55) 0%,
			rgba(241, 241, 239, 0.15) 34%,
			rgba(241, 241, 239, 0.88) 72%,
			var(--color-band) 100%
		);
	}
	.band::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: radial-gradient(
			ellipse 82% 62% at 50% 45%,
			transparent 38%,
			rgba(241, 241, 239, 0.9) 100%
		);
	}

	/* Multiply rather than normal, so the accent sinks into the
	   canvas colour instead of hazing a flat film over it. */
	.tint {
		position: absolute;
		inset: 0;
		z-index: -2;
		opacity: 0.42;
		mix-blend-mode: multiply;
	}

	.copy {
		position: relative;
		max-width: 38rem;
		padding-bottom: clamp(2.5rem, 7vw, 4.5rem);
	}

	.client {
		color: var(--color-band-soft);
		display: block;
		margin-bottom: 0.7rem;
	}

	h3 {
		font-size: clamp(1.75rem, 6vw, 3rem);
		margin: 0;
	}

	p {
		color: var(--color-band-soft);
		margin: 1rem 0 0;
		font-size: clamp(0.95rem, 3.2vw, 1.05rem);
		max-width: 34rem;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 1.2rem;
		border: 1px solid rgba(0, 0, 0, 0.18);
		background: rgba(255, 255, 255, 0.55);
		color: var(--color-band-soft);
		border-radius: 99px;
		padding: 0.32rem 0.7rem;
	}
	.badge.live {
		color: #15803d;
		border-color: rgba(21, 128, 61, 0.3);
		background: rgba(21, 128, 61, 0.08);
	}

	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		margin: 1.1rem 0 0;
		padding: 0;
	}
	.tools li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		border: 1px solid rgba(0, 0, 0, 0.14);
		background: rgba(255, 255, 255, 0.7);
		color: var(--color-band-soft);
		border-radius: 6px;
		padding: 0.3rem 0.55rem;
	}

	.go {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 1.5rem;
		color: #1d4ed8;
		text-decoration: none;
		border-bottom: 1px solid rgba(29, 78, 216, 0.35);
		padding-bottom: 0.2rem;
	}
	.go:hover { border-color: #1d4ed8; }
</style>