import logo from '../../assets/image/icon.png';
import thumbnail from '../../assets/image/thumbnail.jpg';
import { changeLog } from './changeLog';

const slug = 'table-of-content-block';

export const dashboardInfo = (info) => {
	const { version, adminUrl, googleFonts = false, googleFontsNonce = '' } = info;

	return {
		name: 'Table of Contents',
		displayName: '',
		description: 'Table of Content Block automatically generates a clean, customizable table of contents for your WordPress posts and pages.',
		slug,
		version,
		adminUrl,
		googleFonts,
		googleFontsNonce,
		media: {
			logo,
			thumbnail,
			video: 'https://youtu.be/I5d3UJDb3X4'
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: 'https://bblockswp.com/blocks/table-of-content/',
		},
		changelogs: changeLog,
		startButton: {
			label: 'Start Now',
			url: 'wp-admin/post-new.php?post_type=page'
		},
		layoutsLabel: 'Themes',
		layouts: ['Timeline', 'List'],
	};
};

export const demoInfo = {
	title: 'Live Overview',
	description: 'Click on any section to view it live',
	layout: 'list',
	// allInOneLink: 'https://apb.bplugins.com/all-demos-in-one-place/',
	demos: [
		{
			icon: '',
			title: 'Default',
			description: '',
			category: '',
			url: 'https://bblockswp.com/demo/table-of-contents-default/'
		},
		{
			icon: '',
			title: 'Timeline',
			description: '',
			category: '',
			url: 'https://bblockswp.com/demo/table-of-contents-timeline/'
		},
		{
			icon: '',
			title: 'List',
			description: '',
			category: '',
			url: 'https://bblockswp.com/demo/table-of-contents-list/'
		}
	]
}
