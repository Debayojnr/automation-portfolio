<script>
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import Pipeline from '$lib/components/Pipeline.svelte';
	import BuildNote from '$lib/components/BuildNote.svelte';
	import Screenshots from '$lib/components/Screenshots.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { iconFor } from '$lib/data/icons.js';

	let { data } = $props();
	const p = $derived(data.project);

	// Only render link buttons that actually have a URL behind them.
	// A dead "View demo" button costs more trust than a missing one.
	//
	// Scenarios come first and are labelled with the scenario name
	// rather than a generic "open the scenario", because a project can
	// be more than one. Cold storage is intake plus audit export, and a
	// visitor should know which they are opening before the tab loads.
	const links = $derived([
		...(p.scenarios ?? []).map((s) => ({ label: s.label, href: s.href, primary: true })),
		{ label: 'Watch the walkthrough', href: p.links.demo },
		{ label: 'See it live', href: p.links.live }
	].filter((l) => l.href));
</script>

<svelte:head>
	<title>{p.title}, {p.client}</title>
	<meta name="description" content={p.summary} />
</svelte:head>

<SiteHeader crumb={p.client} />

<main>
	<section class="wrap head">
		<span class="status mono">{p.status}</span>
		<h1 class="display">{p.title}</h1>
		<p class="lede">{p.summary}</p>

		{#if links.length}
			<p class="linkhint mono">Open the live scenario</p>
			<div class="links">
				{#each links as link}
					<a class="mono btn" class:primary={link.primary} href={link.href} target="_blank" rel="noopener">
						{link.label}
						<Icon name="out" size="0.75rem" />
					</a>
				{/each}
			</div>
		{/if}
	</section>

	<!-- Walkthrough video, only for projects that have one. Sits above
	     the write-up so a visitor sees the system work before reading
	     about it. preload="metadata" keeps the page light: the file is
	     only fetched once someone presses play. -->
	{#if p.video}
		<section class="wrap video">
			<video
				src={p.video}
				poster={p.screenshots?.[0]?.src ? `/screenshots/${p.screenshots[0].src}` : undefined}
				controls
				playsinline
				preload="metadata"
			></video>
		</section>
	{/if}

	<div class="wrap body">
		<!-- Problem and the manual workflow sit side by side because they
		     are the same fact from two angles: the cost, then the shape of
		     the work that causes it. -->
		<section class="block two">
			<div>
				<h2 class="mono sec">The problem</h2>
				<p>{p.problem}</p>
			</div>
			<div>
				<h2 class="mono sec">Doing it by hand</h2>
				<ul class="manual">
					{#each p.manualBefore as item}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		</section>

		<section class="block">
			<h2 class="mono sec">What I built</h2>
			<p class="big">{p.built}</p>
		</section>

		<section class="block">
			<h2 class="mono sec">How it works</h2>
			<Pipeline steps={p.pipeline} />
		</section>

		<section class="block two">
			<div>
				<h2 class="mono sec">Built with</h2>
				<ul class="tools">
					{#each p.tools as tool}
						{@const icon = iconFor(tool)}
						<li class="mono">
							<span style="color:{icon.colour}"><Icon name={icon.name} size="0.9rem" /></span>
							{tool}
						</li>
					{/each}
				</ul>
			</div>
			<div>
				<h2 class="mono sec">End to end</h2>
				<p class="big">{p.endToEnd}</p>
			</div>
		</section>

		{#if p.notes?.length}
			<section class="block">
				<h2 class="mono sec">Decisions worth knowing</h2>
				<div class="notes">
					{#each p.notes as note}
						<BuildNote {note} />
					{/each}
				</div>
			</section>
		{/if}

		{#if p.result}
			<section class="block">
				<h2 class="mono sec">Result</h2>
				<p class="big">{p.result}</p>
			</section>
		{/if}

		<section class="block">
			<h2 class="mono sec">Inside the build</h2>
			<Screenshots shots={p.screenshots} title={p.title} />
		</section>
	</div>

	<div class="wrap">
		<a class="back mono" href="/">All work samples</a>
	</div>
</main>

<SiteFooter />

<style>
	.head {
		padding-block: clamp(2.5rem, 7vw, 4.5rem) clamp(2rem, 5vw, 3rem);
		border-bottom: 1px solid var(--color-rule);
	}
	.status {
		color: var(--color-ink-soft);
	}
	h1 {
		font-size: clamp(2rem, 6vw, 3.75rem);
		margin: 0.75rem 0 0;
		max-width: 18ch;
	}
	.lede {
		margin: 1.25rem 0 0;
		max-width: 56ch;
		font-size: clamp(1.05rem, 2.2vw, 1.2rem);
		color: var(--color-ink-soft);
	}
	.linkhint {
		color: var(--color-ink-soft);
		margin: 2rem 0 0.75rem;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		text-decoration: none;
		border: 1px solid var(--color-rule-lit);
		border-radius: 99px;
		padding: 0.7rem 1.2rem;
		color: var(--color-ink-soft);
	}
	.btn:hover {
		background: var(--color-paper-deep);
		color: var(--color-ink);
	}
	/* Scenario links carry the wire colour. It is the same signal used
	   on the pipeline nodes, so the button and the thing it opens read
	   as the same object. */
	.btn.primary {
		border-color: rgba(56, 189, 248, 0.4);
		color: var(--color-wire);
		background: rgba(56, 189, 248, 0.05);
	}
	.btn.primary:hover {
		background: var(--color-wire);
		color: var(--color-paper);
	}

	.video {
		padding-top: clamp(2rem, 5vw, 3rem);
	}
	.video video {
		display: block;
		width: 100%;
		max-width: 720px;
		aspect-ratio: 1 / 1;
		border: 1px solid var(--color-rule);
		border-radius: 8px;
		background: var(--color-paper-deep);
	}

	.body {
		padding-block: clamp(2.5rem, 6vw, 4rem);
	}
	/* Every section uses .block for its rhythm. Deliberately one class
	   doing the spacing rather than per-section margins, which is where
	   competing selectors and collapsing margins usually start. */
	.block {
		padding-bottom: clamp(2.5rem, 6vw, 4rem);
	}
	.block.two {
		display: grid;
		gap: clamp(1.75rem, 4vw, 3rem);
	}
	@media (min-width: 820px) {
		.block.two {
			grid-template-columns: 1fr 1fr;
		}
	}

	.sec {
		color: var(--color-ink-soft);
		margin: 0 0 0.9rem;
		font-weight: 500;
	}
	p {
		margin: 0;
		max-width: 60ch;
		color: var(--color-ink-soft);
	}
	.big {
		font-size: 1.2rem;
		color: var(--color-ink);
	}

	.manual {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.manual li {
		color: var(--color-ink-soft);
		padding: 0.55rem 0 0.55rem 1.5rem;
		border-bottom: 1px solid var(--color-rule);
		position: relative;
	}
	.manual li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 1.15rem;
		width: 0.5rem;
		height: 1px;
		background: var(--color-flag);
	}

	.tools {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tools li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		border: 1px solid var(--color-rule);
		background: var(--color-paper-deep);
		border-radius: 6px;
		padding: 0.4rem 0.7rem;
		color: var(--color-ink-soft);
	}

	.notes {
		display: grid;
		gap: 1.75rem;
	}

	.back {
		display: inline-block;
		text-decoration: none;
		border-bottom: 1px solid var(--color-rule);
		padding-bottom: 0.15rem;
	}
	.back:hover {
		color: var(--color-wire);
		border-color: var(--color-wire);
	}
</style>