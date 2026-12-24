import { useState } from 'react';

import SafeHTML from '../../../../../bpl-tools/Components/SafeHTML/SafeHTML';

const GutenbergIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='currentColor'>
	<path d='M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1 14H7v-2h4v2zm0-4H7v-2h4v2zm0-4H7V6h4v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V6h4v2z' />
</svg>;
const ThemeIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
	<polyline points='4 17 10 11 4 5' />
	<line x1='12' y1='19' x2='20' y2='19' />
</svg>;

/**
 * GettingStartedTabs (Table of Contents)
 *
 * Tabbed "how to use" panel. Table of Contents is a Gutenberg block that is
 * inserted directly into a post/page — there is no saved-entry CPT or shortcode.
 */
const GettingStartedTabs = ({
	title = 'Getting Started',
	subtitle = 'Add the Table of Contents block to any post or page in a few clicks.',
	adminUrl
}) => {
	const [active, setActive] = useState(0);

	const tabs = [
		{
			key: 'gutenberg',
			label: 'Gutenberg',
			icon: GutenbergIcon,
			steps: [
				{
					num: 1,
					title: 'Open the Block Editor',
					body: 'Edit any post or page where you want a table of contents to appear.',
					link: adminUrl ? { url: `${adminUrl}post-new.php?post_type=page`, label: 'Create a Page' } : null
				},
				{ num: 2, title: 'Insert the Block', body: 'Click <strong>+</strong> (Add block), search for <code>Table of Contents</code>, and insert it.' },
				{ num: 3, title: 'It Builds Itself', body: 'The block automatically scans the headings on your page and generates the list — no manual entries needed.' }
			]
		},
		{
			key: 'customize',
			label: 'Customize',
			icon: ThemeIcon,
			steps: [
				{ num: 1, title: 'Pick a Layout', body: 'Choose from <strong>Default</strong>, <strong>List</strong>, or <strong>Timeline</strong> layouts in the block sidebar.' },
				{ num: 2, title: 'Select Headings', body: 'Decide which heading levels (H1–H6) are included and enable nested items for a hierarchical outline.' },
				{ num: 3, title: 'Style It', body: 'Tune colors, spacing, and typography from the settings panel — every change previews live.' }
			]
		}
	];

	if (!tabs?.length) return null;

	return <div className='bp3dGettingStarted bp3dGsTabbed bPlDashboardCard'>
		<div className='bp3dGsHeader'>
			<h2>{title}</h2>
			<p>{subtitle}</p>
		</div>

		<div className='bp3dGsTabsNav' role='tablist'>
			{tabs.map((tab, index) => (
				<button
					key={tab.key || index}
					type='button'
					role='tab'
					aria-selected={active === index}
					className={`bp3dGsTab ${active === index ? 'isActive' : ''}`}
					onClick={() => setActive(index)}
				>
					<span className='bp3dGsTabIcon'>{tab.icon}</span>
					<span>{tab.label}</span>
				</button>
			))}
		</div>

		<div className='bp3dGsTabsViewport'>
			<div className='bp3dGsTabsTrack' style={{ transform: `translateX(-${active * 100}%)` }}>
				{tabs.map((tab, tIdx) => (
					<div key={tab.key || tIdx} className='bp3dGsTabPanel' role='tabpanel' aria-hidden={active !== tIdx}>
						<div className='bp3dGsSteps'>
							{tab.steps?.map((step, sIdx) => (
								<div key={step.num || sIdx} className='bp3dGsStep'>
									<span className='bp3dGsStepNum'>{step.num || sIdx + 1}</span>

									<div className='bp3dGsStepBody'>
										<h3>{step.title}</h3>
										<SafeHTML as='p' html={step.body} tags={['strong', 'code']} />
										{step.link && <a className='bp3dGsLink' href={step.link.url}>{step.link.label} →</a>}
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	</div>;
};

export default GettingStartedTabs;
