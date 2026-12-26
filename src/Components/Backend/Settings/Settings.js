import { InspectorControls } from '@wordpress/block-editor';
import { Notice, PanelBody, TabPanel } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import Advanced from '../../../../../bpl-tools/Advanced';
import { tabController } from '../../../../../bpl-tools/utils/functions';

import { hiddenOn } from '../../../utils/functions';
import { transformMaskCSS } from '../../../utils/generateCSS';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = (props) => {
	const { attributes, setAttributes } = props;
	const { advanced } = attributes;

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
					{transformMaskCSS('', advanced) && <PanelBody>
						<Notice status='warning' isDismissible={false} actions={[{ label: __('Remove them', 'table-of-content-block'), onClick: () => setAttributes({ advanced: { ...advanced, transform: undefined, mask: undefined } }) }]}>
							{__('Transform and Mask are no longer settings of this block. The ones saved with it are still used until you remove them.', 'table-of-content-block')}
						</Notice>
					</PanelBody>}

					<Advanced advanced={{ ...advanced, responsive: hiddenOn(advanced?.responsive) }} onChange={(value) => setAttributes({ advanced: value })} />
				</>}
			</>}</TabPanel>
		</InspectorControls>
	</>;
};
export default Settings;