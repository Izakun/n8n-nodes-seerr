const { src, dest, parallel } = require('gulp');

// `encoding: false` is required on gulp 5 so binary icons (PNG) are not corrupted;
// harmless for SVG. Keeps icon copying safe across formats.
function nodeIcons() {
	return src('nodes/**/*.{png,svg}', { encoding: false }).pipe(dest('dist/nodes'));
}

function credentialIcons() {
	return src('credentials/**/*.{png,svg}', { allowEmpty: true, encoding: false }).pipe(
		dest('dist/credentials'),
	);
}

// Copy the node codex (.node.json) so n8n reads its categories, aliases and docs links.
function nodeCodex() {
	return src('nodes/**/*.node.json', { allowEmpty: true }).pipe(dest('dist/nodes'));
}

exports['build:icons'] = parallel(nodeIcons, credentialIcons, nodeCodex);
