import { createRoot } from 'react-dom/client';

import generateCSS from '../../bpl-tools/Advanced/generateCSS';
import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';
// import TableFront from './Components/Frontend/TableFront';
import './style.scss';
import { cleanCSSValues } from './utils/functions';
import TableOfContent from './Components/Frontend/TableOfContent';

// Dashboard > Settings > Load Google Fonts. table-of-content-block.php prints the value.
setGoogleFonts(Boolean(window.tbcnbGoogleFonts));

document.addEventListener('DOMContentLoaded', () => {
	const tableOfContentEls = document.querySelectorAll('.wp-block-table-of-content-block-table-of-content');
	tableOfContentEls.forEach(tableOfContentEl => {
		const attributes = JSON.parse(tableOfContentEl.dataset.attributes);
		// Posts saved by former versions can have headings without an id
		attributes.headings = attributes.headings?.map((heading, i) => heading.id ? heading : { ...heading, id: `bppb-heading-anchor-${1000 + i}` });

		createRoot(tableOfContentEl).render(
			<>
				<style dangerouslySetInnerHTML={{ __html: `${generateCSS(tableOfContentEl.id, { ...cleanCSSValues(attributes.advanced), css: attributes.advanced?.css }, false)}` }}></style>
				<TableOfContent attributes={attributes} id={tableOfContentEl.id} />
				{/* <TableFront attributes={attributes} id={tableOfContentEl.id} /> */}
			</>
		);

		tableOfContentEl?.removeAttribute('data-attributes');
	});
});