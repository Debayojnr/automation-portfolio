<script>
	// Two kinds only.
	//   decision  - a call made during the build and why
	//   constraint- where the system does not work, stated plainly
	//
	// Constraints are the reason rust exists in the palette. A portfolio
	// that only lists wins reads like marketing. One honest limit does
	// more for credibility with a technical buyer than three more bullet
	// points of features.
	let { note } = $props();
	const isConstraint = $derived(note.kind === 'constraint');
</script>

<div class="note" class:constraint={isConstraint}>
	<span class="kind mono">{isConstraint ? 'Where it does not work' : 'Build decision'}</span>
	<h4 class="display">{note.title}</h4>
	<p>{note.text}</p>
</div>

<style>
	.note {
		border-left: 2px solid var(--color-rule);
		padding-left: 1.1rem;
		padding-block: 0.15rem;
	}
	.constraint {
		border-left-color: var(--color-flag);
	}
	.kind {
		color: var(--color-ink-soft);
	}
	.constraint .kind {
		color: var(--color-flag);
	}
	h4 {
		font-size: 1.02rem;
		margin: 0.35rem 0 0.3rem;
		font-weight: 600;
	}
	p {
		margin: 0;
		color: var(--color-ink-soft);
		max-width: 60ch;
	}
</style>
