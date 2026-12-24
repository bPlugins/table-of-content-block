import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

// The header without a plan: this plugin has no Pro version, so nothing to upgrade to
import Header from '../../../bpl-tools/Admin/Header/Base';
import { ourPluginsIcon } from '../../../bpl-tools/Admin/utils/icons';
import Button from '../../../bpl-tools/Components/Button/Button';

const navigation = [
	{ name: 'Welcome', href: '/welcome' },
	{ name: 'Demos', href: '/demos' },
	{ name: 'Settings', href: '/settings' }
];

const Layout = (props) => {
	const location = useLocation();

	return (
		<div className="bPlDashboard">
			<Header {...props} buttons={<Button href="#our-plugins">
				{ourPluginsIcon}
				{__('Our Plugins', 'table-of-content-block')}
			</Button>}>
				<nav className="bPlDashboardNav">
					{navigation?.map((item, index) => (
						<Link
							key={index}
							to={item.href}
							className={`navLink ${location.pathname === item.href ? "active" : ""
								}`}
						>
							{item.name}
						</Link>
					))}
				</nav>
			</Header>

			<main className="bPlDashboardMain">
				<Outlet />
			</main>
		</div>
	);
};
export default Layout;