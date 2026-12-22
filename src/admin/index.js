import { createRoot } from 'react-dom/client';

import '../../../bpl-tools/Admin/style.scss';
import App from './App';
import { dashboardInfo } from './utils/data';
import './style.scss';

document.addEventListener('DOMContentLoaded', () => {
	const adminEl = document.getElementById('tbcnbAdminDashboard');

	if (!adminEl) return;

	let dashboard = {};
	try {
		const raw = adminEl?.dataset?.dashboard;
		if (raw && raw !== 'undefined' && raw !== '') {
			dashboard = JSON.parse(raw);
		}
	} catch (e) {
		// eslint-disable-next-line no-console
		console.warn('Table of Content Block: Invalid attributes JSON', e);
	}

	createRoot(adminEl).render(<App {...dashboardInfo(dashboard)} nonce={dashboard?.nonce} />);
});
