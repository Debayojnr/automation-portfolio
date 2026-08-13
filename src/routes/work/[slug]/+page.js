import { error } from '@sveltejs/kit';
import { projects, getProject } from '$lib/data/projects.js';

// entries() tells the prerenderer which slugs exist. Without it, the
// build only prerenders pages it can reach by crawling links, so a
// project that ever gets unlinked from the index would silently 404
// in production while still working fine in dev.
export function entries() {
	return projects.map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
	const project = getProject(params.slug);
	if (!project) error(404, 'No such project');
	return { project };
}
