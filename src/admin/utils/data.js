import { changeLog } from './changeLog';

const slug = 'table-of-content-block';

export const dashboardInfo = (info) => {
	const { version, adminUrl } = info;

	return {
		name: 'Table of Contents',
		displayName: '',
		description: 'Table of Content Block automatically generates a clean, customizable table of contents for your WordPress posts and pages.',
		slug,
		version,
		isPremium: false,
		hasPro: false,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://templates.bplugins.com/wp-content/uploads/2026/08/table-of-content-block-explainer-thumb-b.png`,
			video: 'https://youtu.be/I5d3UJDb3X4?si=LsUeNNjsqe0bkFgP',
			isYoutube: true,
			isBanner: true
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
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
			type: 'iframe',
			url: 'https://bblockswp.com/demo/table-of-contents-default/'
		},
		{
			icon: '',
			title: 'Timeline',
			description: '',
			category: '',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/table-of-contents-timeline/'
		},
		{
			icon: '',
			title: 'List',
			description: '',
			category: '',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/table-of-contents-list/'
		}
	]
}
