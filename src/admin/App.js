import { useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

import Demos from '../../../bpl-tools/Admin/Demos';
import OurPlugins from '../../../bpl-tools/Admin/OurPlugins';

import Layout from './Layout';
import Settings from './pages/Settings/Settings';
import Welcome from './pages/Welcome/Welcome';
import { demoInfo } from './utils/data';

const App = (props) => {
	// Kept here so the Settings tab still shows the saved value after switching tabs.
	const [googleFonts, setGoogleFonts] = useState(props.googleFonts);

	return <HashRouter>
		<Routes>
			<Route path='/' element={<Layout {...props} />}>

				<Route index element={<Navigate to='/welcome' replace />} />

				<Route path='welcome' element={<Welcome {...props} />} />

				<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

				<Route path='settings' element={<Settings {...props} googleFonts={googleFonts} setGoogleFonts={setGoogleFonts} />} />

				<Route path='our-plugins' element={<OurPlugins {...props} />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />

			</Route>
		</Routes>
	</HashRouter>;
};

export default App;
