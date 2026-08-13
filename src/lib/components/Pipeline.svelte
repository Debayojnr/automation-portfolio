<script>
	// THE SIGNATURE ELEMENT.
	//
	// Every project on this site is a pipeline, so the one visual idea
	// the page is built around is a wire running down the steps with a
	// node at each stage, echoing a Make scenario canvas.
	//
	// Numbering is used here and nowhere else on the site. That is the
	// rule: numbered markers are only honest when the content genuinely
	// is a sequence. Here step 3 really does depend on step 2. On the
	// index page, where projects have no order, there are no numbers.
	//
	// The nodes draw in on scroll. Chosen over animating every element
	// on the page because one orchestrated moment reads as intent and
	// scattered effects read as a template.

	let { steps = [] } = $props();

	let host = $state(null);
	let revealed = $state(false);

	$effect(() => {
		if (!host) return;

		// Reduced motion means no reveal at all, not a faster reveal.
		// A shortened animation is still motion for someone who asked
		// for none.
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) {
			revealed = true;
			return;
		}

		// IntersectionObserver over a scroll listener: no polling, and it
		// unhooks itself the moment it has fired. Edge case this avoids:
		// on a short viewport or a deep link the section can already be
		// on screen at mount, and the observer fires immediately for that
		// case where a scroll handler would wait for a scroll that never
		// comes.
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					revealed = true;
					io.disconnect();
				}
			},
			{ threshold: 0.12 }
		);

		io.observe(host);
		return () => io.disconnect();
	});
</script>

<ol class="rail" class:revealed bind:this={host}>
	{#each steps as step, i}
		<li class="step" style="--delay: {i * 70}ms">
			<span class="node" aria-hidden="true"></span>
			<span class="index mono">{String(i + 1).padStart(2, '0')}</span>
			<div class="body">
				<span class="label mono">{step.label}</span>
				<p>{step.text}</p>
			</div>
		</li>
	{/each}
</ol>

<style>
	.rail {
		position: relative;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* The wire itself. Drawn as a pseudo element rather than a border on
	   the list so it can stop short of the last node instead of running
	   past it into empty space. */
	.rail::before {
		content: '';
		position: absolute;
		left: 0.3125rem;
		top: 0.55rem;
		bottom: 0.55rem;
		width: 1px;
		background: var(--color-wire);
		opacity: 0.35;
		transform-origin: top;
		transform: scaleY(0);
		transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.rail.revealed::before {
		transform: scaleY(1);
	}

	.step {
		position: relative;
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 1rem;
		padding-left: 1.75rem;
		padding-bottom: 1.6rem;
	}

	.step:last-child {
		padding-bottom: 0;
	}

	.node {
		position: absolute;
		left: 0;
		top: 0.5rem;
		width: 0.6875rem;
		height: 0.6875rem;
		border-radius: 50%;
		background: var(--color-paper);
		border: 1.5px solid var(--color-wire);
		opacity: 0;
		transform: scale(0.4);
		transition:
			opacity 380ms ease,
			transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1);
		transition-delay: var(--delay);
	}

	.rail.revealed .node {
		opacity: 1;
		transform: scale(1);
	}

	.index {
		color: var(--color-wire);
		padding-top: 0.28rem;
		opacity: 0.75;
	}

	.body p {
		margin: 0.15rem 0 0;
		color: var(--color-ink-soft);
		max-width: 58ch;
	}

	.label {
		color: var(--color-ink);
		font-weight: 500;
	}

	@media (max-width: 640px) {
		.step {
			grid-template-columns: 1fr;
			row-gap: 0.1rem;
		}
		.index {
			padding-top: 0;
		}
	}
</style>
