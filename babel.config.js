module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		// Gives bpl-tools' strings this plugin's text domain. It has to come before makepot.
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'table-of-content-block' }],
		// make-pot can't read build/index.js because of the CSS code editor in it, so the strings are collected while building
		['@wordpress/babel-plugin-makepot', { output: 'languages/table-of-content-block-js.pot' }]
	]
};
