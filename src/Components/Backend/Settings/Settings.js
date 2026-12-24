import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import Advanced from '../../../../../bpl-tools/Advanced/Free';
import { tabController } from '../../../../../bpl-tools/utils/functions';

import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = (props) => {
	const { attributes, setAttributes } = props;
	const { advanced } = attributes;

	const defEnabled = {
		dimension: ['padding', 'margin'],
		background: ['normal', 'hover', 'overlay'],
		borderShadow: ['normal', 'hover', 'border', 'shadow'],
		visibility: ['zIndex', 'overflow'],
		responsive: true,
		// Only for users who may edit CSS: table-of-content-block.php takes it out of anyone else's post
		...(window.tbcnbCustomCSS ? { css: true } : {})
	}

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>{tab => <>
				{'general' === tab.name && <>
					<General {...props} />

				</>}


				{'style' === tab.name && <>
					<Style {...props} />
				</>}
				{'advanced' === tab.name && <>
					<Advanced advanced={advanced} onChange={(value) => setAttributes({ advanced: value })} enabled={defEnabled} />
				</>}
			</>}</TabPanel>
		</InspectorControls>
	</>;
};
export default Settings;