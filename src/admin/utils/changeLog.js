export const changeLog = [
	{
		version: '1.0.11 - 26 December 2026',
		list: [
			'Added: Highlight Current Section setting. While a visitor scrolls, the table highlights the section on the screen. It is off by default.',
			'Added: Load Google Fonts setting in Table of Contents > Settings. It is off by default: turn it on if a block uses a Google font.',
			'Fixed: Security of the custom CSS, the block title, the block\'s CSS values, and the opt-in requests.',
			'Fixed: Some links went to the wrong heading or did nothing: headings with the same text, with quotes or dashes, or added to the post later.',
			'Fixed: A click on a link jumped instead of scrolling smoothly on some sites, and could stop before the heading or under a sticky header.',
			'Fixed: A click on the number or beside the text of a link did nothing. At the end of the page, where it can\'t scroll further, the heading now blinks.',
			'Fixed: The block disappeared when all heading tags were removed.',
			'Fixed: A long list was cut off on narrow screens.',
			'Fixed: The Max Height setting, and the sticky position of blocks made with the first versions, did not always work.',
			'Fixed: "Hide on Tablet" also hid the block on phones. Blocks saved that way stay hidden there until you turn off "Hide on Mobile".',
			'Fixed: Marker Color and Size did nothing for numbers. Blocks you already have change only when you edit these settings.',
			'Fixed: In the editor, a size for tablets or phones was not always saved, and redo did not work.',
			'Fixed: The table now updates when headings are moved, or edited inside groups and columns.',
			'Changed: Only administrators and editors can add custom CSS to the block (on a multisite network, only super admins). Everyone else keeps the CSS a block already has.',
			'Changed: The dashboard and the opt-in screen load nothing from other servers.',
			'Removed: Transform and Mask settings from the Advanced panel. Blocks that already use them keep their look.',
			'Updated: Freemius Lite SDK to version 2.3.4, other bundled libraries, and the readme.'
		],
		type: 'fix'
	},
	{
		version: '1.0.10 - 17 August 2026',
		list: [
			'Added: Two new themes, Timeline and List.'
		],
		type: 'new'
	},
	{
		version: '1.0.9 - 14 June 2026',
		list: [
			'Fixed: iframe issues in the latest WordPress version.',
			'Fixed: Jump issue in smooth scroll.',
			'Fixed: Anchor link issue.',
			'Changed: Block icon color.'
		],
		type: 'fix'
	},
	{
		version: '1.0.8 - 29 April 2026',
		list: [
			'Added: Nested heading option.'
		],
		type: 'new'
	},
	{
		version: '1.0.7 - 10 March 2026',
		list: [
			'Fixed: Heading innerTag remove issue.'
		],
		type: 'fix'
	},
	{
		version: '1.0.6 - 06 August 2025',
		list: [
			'Added: Free SDK integration.'
		],
		type: 'new'
	},
	{
		version: '1.0.5 - 15 May 2025',
		list: [
			'Fixed: Navigation.'
		],
		type: 'fix'
	},
	{
		version: '1.0.3 - 21 April 2025',
		list: [
			'Fixed: Toggle icon.'
		],
		type: 'fix'
	},
	{
		version: '1.0.2 - 16 April 2025',
		list: [
			'Updated: Readme and block icon.'
		],
		type: 'update'
	},
	{
		version: '1.0.1 - 30 March 2025',
		list: [
			'Improvements.'
		],
		type: 'update'
	},
	{
		version: '1.0.0',
		list: [
			'Initial Release.'
		],
		type: 'new'
	}
];
