import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../../bpl-tools/hooks/useWPAjax';
import { shieldIcon } from '../../../../../bpl-tools/Admin/utils/icons';
import '../../../../../bpl-tools/Admin/Settings/style.scss';

import './style.scss';

// Whether the block may load Google Fonts. Off until an administrator turns it on (saved in includes/Dashboard.php).
const Settings = ({ version, googleFonts, setGoogleFonts, googleFontsNonce }) => {
	const [notice, setNotice] = useState('');

	const { data, saveData, isLoading, error } = useWPAjax('tbcnb_save_google_fonts', { nonce: googleFontsNonce }, false);

	useEffect(() => {
		if (data) {
			setGoogleFonts(data.enabled);
			setNotice(data.message);
		}
	}, [data]);

	useEffect(() => {
		if (error) {
			setNotice(__('Could not save the setting. Reload the page and try again.', 'table-of-content-block'));
		}
	}, [error]);

	return <div className='bPlDashboardSettings tbcnbSettings'>
		<header className='settingsHero'>
			<span className='settingsEyebrow'>{__('Settings', 'table-of-content-block')}</span>
			<h1>{__('Manage plugin preferences', 'table-of-content-block')}</h1>
			<p>{__('Control how Table of Contents behaves on your site.', 'table-of-content-block')}</p>
		</header>

		<section className='settingsStatus'>
			<div className='settingsStatusIcon'>{shieldIcon}</div>

			<div className='settingsStatusBody'>
				<h2>{__('Your data is protected', 'table-of-content-block')}</h2>
				<p>{__('Even if you deactivate or uninstall the plugin, your settings and tables of contents stay intact. Uninstalling removes only the opt-in data.', 'table-of-content-block')}</p>
			</div>

			{version && <span className='settingsVer'>v{version}</span>}
		</section>

		<section className='settingsCard'>
			<header className='settingsCardHead'>
				<div>
					<h2>{__('Load Google Fonts', 'table-of-content-block')}</h2>
					<p>{__('When this is on, a font chosen in the Typography settings of a Table of Contents block loads from Google Fonts, in the editor and on your site. The browser of each visitor then requests the font from Google, which receives their IP address. When it is off, nothing is requested from Google and the chosen font shows only if your theme or the visitor\'s device has it.', 'table-of-content-block')}</p>
				</div>
			</header>

			<footer className='settingsCardFoot'>
				<div className='toggleRow'>
					<label className='settingsToggle'>
						<input type='checkbox' checked={googleFonts} onChange={() => saveData({ enabled: !googleFonts })} disabled={isLoading} aria-label={__('Load Google Fonts', 'table-of-content-block')} />
						<span className='toggleSlider' />
					</label>

					<div className='toggleLabel'>
						<strong>{googleFonts ? __('Google Fonts are ON', 'table-of-content-block') : __('Google Fonts are OFF', 'table-of-content-block')}</strong>
						<span>{googleFonts ? __('Chosen fonts load from Google', 'table-of-content-block') : __('Nothing is loaded from Google', 'table-of-content-block')}</span>
					</div>
				</div>

				<span className='settingsSaving' role='status'>{isLoading ? __('Saving…', 'table-of-content-block') : notice}</span>
			</footer>
		</section>
	</div>;
};
export default Settings;
