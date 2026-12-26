const fs = require('fs');
const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const here = file => path.resolve(__dirname, file);

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin': './src/admin/index.js'
	},
	plugins: [
		...plugins,
		// Checks the code by the rules in .eslintrc.js. The plugin's zip has no such file: hidden files are not allowed in it
		...(fs.existsSync(here('.eslintrc.js')) ? [new ESLintPlugin()] : [])
	],
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...defaultConfig.resolve.alias,
			// These two ship in the versions that package.json and readme.txt name, not in the ones bpl-tools has installed
			'ace-builds': here('node_modules/ace-builds'),
			'immer$': here('node_modules/immer/dist/immer.mjs'),
			// Of React Ace only the editor itself, without its diff and split views and the packages in reactAce.js
			'react-ace$': here('../bpl-tools/node_modules/react-ace/lib/ace.mjs'),
			'prop-types$': here('src/utils/reactAce.js'),
			'fast-equals$': here('src/utils/reactAce.js')
		}
	},
	optimization: {}
};