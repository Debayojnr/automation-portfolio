// Maps a tool name from projects.js to an icon and a colour.
//
// Matching is done on keywords rather than exact strings, so renaming
// "Make.com" to "Make" in the data file does not silently drop the
// icon. Anything unmatched falls back to the flow glyph, which means a
// new tool always renders something rather than leaving a hole.
//
// Colours are the tool's own brand hue where there is an obvious one,
// so the row reads as a stack at a glance instead of a grey blur.

const RULES = [
	[/make/i, 'flow', '#A855F7'],
	[/openai|gpt|whisper|\bai\b/i, 'ai', '#10A37F'],
	[/supabase/i, 'db', '#3ECF8E'],
	[/airtable/i, 'db', '#FCB400'],
	[/ffmpeg|node|railway|video/i, 'film', '#38BDF8'],
	[/cloudflare|r2|storage/i, 'cloud', '#F38020'],
	[/twilio|whatsapp/i, 'chat', '#25D366'],
	[/sheets|google/i, 'sheet', '#34A853'],
	[/telegram/i, 'send', '#29A9EA'],
	[/hubspot|crm/i, 'crm', '#FF7A59'],
	[/qr|label/i, 'qr', '#38BDF8'],
	[/netlify|vercel|deploy/i, 'globe', '#32E6E2'],
	[/resend|email|mail/i, 'mail', '#FB7185'],
	[/temp|cold/i, 'temp', '#7DD3FC']
];

export function iconFor(tool) {
	for (const [pattern, name, colour] of RULES) {
		if (pattern.test(tool)) return { name, colour };
	}
	return { name: 'flow', colour: '#8A8A94' };
}