import adapter from '@sveltejs/adapter-static';

// Static site. No database, no server routes, nothing dynamic.
// Everything prerenders to flat HTML, which is the correct shape
// for a portfolio and makes hosting free and instant.
export default {
	kit: {
		adapter: adapter({ fallback: null })
	}
};
