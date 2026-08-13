import adapter from '@sveltejs/adapter-static';

// Static site. No database, no server routes, nothing dynamic.
// Everything prerenders to flat HTML.
//
// Deliberately no options passed. adapter-static detects Vercel and
// wires the output location up itself in zero config mode, but any
// option turns that off, which is what caused the "No Output Directory
// named public" failure. Locally it still writes to build/ as before.
export default {
	kit: {
		adapter: adapter()
	}
};