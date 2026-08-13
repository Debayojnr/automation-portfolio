<script>
	// THE ICON SET.
	//
	// Every glyph here is drawn by hand as SVG paths. No icon library,
	// no emoji, no image files. Reasons: emoji render differently on
	// every OS and read as clip art, and a library would pull a
	// dependency in for a dozen shapes.
	//
	// All of them are built on the same rules so they sit together as
	// a family: 16x16 box, 1.3 stroke weight, round joins, and colour
	// inherited from the parent via currentColor so one icon can be
	// cyan in a band and grey in the footer without a second copy.

	let { name, size = '1rem', label = '' } = $props();

	const paths = {
		flow: `<circle cx="4" cy="8" r="2" fill="currentColor"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M6 8l4-3M6 8l4 3" stroke="currentColor" stroke-width="1.3" fill="none"/>`,
		ai: `<path d="M8 2l1.6 4.4L14 8l-4.4 1.6L8 14l-1.6-4.4L2 8l4.4-1.6z" fill="currentColor"/>`,
		db: `<ellipse cx="8" cy="4" rx="5" ry="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".6"/>`,
		film: `<rect x="2" y="3.5" width="12" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M6 3.5v9M10 3.5v9" stroke="currentColor" stroke-width="1.1"/>`,
		cloud: `<path d="M4.5 12a3 3 0 0 1 .4-6 4 4 0 0 1 7.5 1.2A2.6 2.6 0 0 1 12 12z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`,
		chat: `<path d="M2.5 4.5A2 2 0 0 1 4.5 3h7a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2H7l-3.5 3v-3a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.5 6.5h5M5.5 8.8h3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`,
		sheet: `<rect x="3" y="2.5" width="10" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 6.5h10M3 10h10M7.5 6.5v7" stroke="currentColor" stroke-width="1.1"/>`,
		send: `<path d="M14 2L2 7l4.5 1.8L8.5 14z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`,
		mail: `<rect x="2" y="4" width="12" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 5l5.5 4 5.5-4" fill="none" stroke="currentColor" stroke-width="1.3"/>`,
		qr: `<rect x="2.5" y="2.5" width="4.5" height="4.5" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M9 9h2v2H9zM12 12h1.5v1.5H12z" fill="currentColor"/>`,
		crm: `<circle cx="8" cy="5.5" r="2.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3.2 13.2a4.8 4.8 0 0 1 9.6 0" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`,
		globe: `<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 8h11M8 2.5c1.6 1.7 2.4 3.6 2.4 5.5S9.6 12.3 8 13.5C6.4 12.3 5.6 10.4 5.6 8S6.4 4.2 8 2.5z" fill="none" stroke="currentColor" stroke-width="1.1"/>`,
		call: `<path d="M4.5 2.5h2l1 3-1.5 1.1a8 8 0 0 0 3.9 3.9L11 9l3 1v2a1.5 1.5 0 0 1-1.6 1.5A10.5 10.5 0 0 1 2.5 4.1 1.5 1.5 0 0 1 4.5 2.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`,
		temp: `<path d="M6.4 9.2V4a1.6 1.6 0 1 1 3.2 0v5.2a3 3 0 1 1-3.2 0z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="11.6" r="1.3" fill="currentColor"/>`,
		linkedin: `<rect x="2" y="2" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5 6.8v4.4M5 4.6v.1M8 11.2V8.6a1.6 1.6 0 0 1 3 0v2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/>`,
		out: `<path d="M6.5 3.5H3.5v9h9v-3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M9 3.5h3.5V7M12.5 3.5L7.5 8.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`,
		live: `<circle cx="8" cy="8" r="4" fill="currentColor"/>`
	};

	const d = $derived(paths[name] ?? paths.flow);
</script>

<svg
	viewBox="0 0 16 16"
	style="width:{size};height:{size}"
	role={label ? 'img' : 'presentation'}
	aria-label={label || undefined}
	aria-hidden={label ? undefined : 'true'}
>
	{@html d}
</svg>

<style>
	svg {
		display: block;
		flex: none;
		color: inherit;
	}
</style>