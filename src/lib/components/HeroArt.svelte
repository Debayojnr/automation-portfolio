<!--
	THE HERO ARTWORK.

	A drawn scene rather than a screenshot: a silent property clip on
	the left, the narration being written in the middle, the finished
	narrated clip on the right, with data pulsing along the wires
	between them. It tells the voiceover system in one picture, which
	is the strongest thing to lead with because that is the only
	system with a paying client running it in production.

	Pure inline SVG. No image request, no layout shift, scales to any
	width without a second asset.
-->
<svg viewBox="0 0 800 300" role="img" aria-label="A silent property video becoming a narrated one">
	<defs>
		<linearGradient id="hero-violet" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0%" stop-color="#C084FC" />
			<stop offset="100%" stop-color="#7C3AED" />
		</linearGradient>
		<linearGradient id="hero-wire" x1="0" x2="1">
			<stop offset="0%" stop-color="#FBBF24" />
			<stop offset="50%" stop-color="#A855F7" />
			<stop offset="100%" stop-color="#38BDF8" />
		</linearGradient>
	</defs>

	<!-- stage glow under the whole scene -->
	<ellipse cx="400" cy="270" rx="300" ry="34" fill="url(#hero-violet)" opacity=".18" />

	<!-- wires, each drawn twice: a static dim line and a moving pulse -->
	<path d="M215,150 C270,150 280,150 330,150" stroke="url(#hero-wire)" stroke-width="1.6" fill="none" opacity=".5" />
	<path class="flow" d="M215,150 C270,150 280,150 330,150" stroke="#A855F7" stroke-width="2.4" fill="none" />
	<path d="M470,150 C520,150 530,150 585,150" stroke="url(#hero-wire)" stroke-width="1.6" fill="none" opacity=".5" />
	<path class="flow delayed" d="M470,150 C520,150 530,150 585,150" stroke="#38BDF8" stroke-width="2.4" fill="none" />

	<!-- LEFT: the raw clip, silent -->
	<g class="floaty">
		<rect x="40" y="80" width="175" height="140" rx="12" fill="#0E0E13" stroke="#2A2A33" />
		<rect x="52" y="92" width="151" height="86" rx="7" fill="#12121A" />
		<circle cx="176" cy="112" r="9" fill="#FBBF24" opacity=".8" />
		<path d="M80 160 L112 132 L144 160 Z" fill="#2A2A38" />
		<rect x="88" y="158" width="48" height="20" fill="#1E1E29" />
		<rect x="100" y="164" width="10" height="14" fill="#FBBF24" opacity=".55" />
		<rect x="146" y="146" width="34" height="32" fill="#232331" />
		<rect x="153" y="153" width="8" height="8" fill="#38BDF8" opacity=".4" />
		<rect x="166" y="153" width="8" height="8" fill="#38BDF8" opacity=".25" />
		<rect x="52" y="176" width="151" height="2" fill="#2F2F3C" />
		<text x="60" y="200" class="cap">RAW CLIP, SILENT</text>
	</g>

	<!-- MIDDLE: script and voice being generated -->
	<g>
		<rect x="330" y="88" width="140" height="124" rx="12" fill="#0E0E13" stroke="#2A2A33" />
		<circle cx="400" cy="120" r="15" fill="url(#hero-violet)" opacity=".9" />
		<path d="M396 114v12l9-6z" fill="#0B0B0E" />
		<g class="wave" fill="url(#hero-violet)">
			{#each Array(10) as _, i}
				<rect x={352 + i * 10} y="146" width="4" height="30" rx="2" style="animation-delay:{i * 0.1}s" />
			{/each}
		</g>
		<text x="344" y="198" class="cap">SCRIPT, VOICE</text>
	</g>

	<!-- RIGHT: the finished narrated clip -->
	<g class="floaty late">
		<rect x="585" y="80" width="175" height="140" rx="12" fill="#0E0E13" stroke="#2A2A33" />
		<rect x="597" y="92" width="151" height="86" rx="7" fill="#12121A" />
		<path d="M625 160 L657 132 L689 160 Z" fill="#2A2A38" />
		<rect x="633" y="158" width="48" height="20" fill="#1E1E29" />
		<rect x="645" y="164" width="10" height="14" fill="#FBBF24" opacity=".55" />
		<rect x="691" y="146" width="34" height="32" fill="#232331" />
		<g transform="translate(706,104)">
			<path d="M0 4h5l6-5v16l-6-5H0z" fill="#4ADE80" />
			<path d="M14 3a7 7 0 0 1 0 10" stroke="#4ADE80" stroke-width="1.6" fill="none" stroke-linecap="round" />
		</g>
		<rect x="597" y="176" width="151" height="2" fill="#2F2F3C" />
		<rect x="597" y="176" width="106" height="2" fill="#4ADE80" />
		<text x="605" y="200" class="cap done">NARRATED, READY</text>
	</g>
</svg>

<style>
	svg {
		width: 100%;
		height: auto;
		display: block;
		overflow: visible;
	}

	.cap {
		font-family: var(--font-mono);
		font-size: 9px;
		fill: #6b6b78;
		letter-spacing: 1px;
	}
	.cap.done { fill: #4ade80; }

	/* Dash offset animation reads as data moving along the wire.
	   A long gap with a short dash means one pulse travels at a time
	   rather than the whole line marching. */
	@keyframes flow { to { stroke-dashoffset: -140; } }
	.flow {
		stroke-dasharray: 5 135;
		animation: flow 3.4s linear infinite;
	}
	.flow.delayed { animation-delay: 0.9s; }

	@keyframes bar {
		0%, 100% { transform: scaleY(0.25); }
		50% { transform: scaleY(1); }
	}
	.wave rect {
		transform-origin: center;
		animation: bar 1.4s ease-in-out infinite;
	}

	@keyframes float {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(-6px); }
	}
	.floaty { animation: float 6s ease-in-out infinite; }
	.floaty.late { animation-delay: 2s; }

	/* Reduced motion kills every animation outright rather than
	   shortening it. A faster animation is still motion for someone
	   who asked for none. */
	@media (prefers-reduced-motion: reduce) {
		.flow, .wave rect, .floaty { animation: none; }
	}
</style>