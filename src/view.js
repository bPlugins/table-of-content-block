import { createRoot } from 'react-dom/client';

import generateCSS from '../../bpl-tools/Advanced/generateCSS';
// import TableFront from './Components/Frontend/TableFront';
import './style.scss';
import TableOfContent from './Components/Frontend/TableOfContent';

document.addEventListener('DOMContentLoaded', () => {
	const tableOfContentEls = document.querySelectorAll('.wp-block-table-of-content-block-table-of-content');
	tableOfContentEls.forEach(tableOfContentEl => {
		const attributes = JSON.parse(tableOfContentEl.dataset.attributes);

		createRoot(tableOfContentEl).render(
			<>
				<style dangerouslySetInnerHTML={{ __html: `${generateCSS(tableOfContentEl.id, attributes.advanced, false)}` }}></style>
				<TableOfContent attributes={attributes} id={tableOfContentEl.id} />
				{/* <TableFront attributes={attributes} id={tableOfContentEl.id} /> */}
			</>
		);

		tableOfContentEl?.removeAttribute('data-attributes');
	});
});