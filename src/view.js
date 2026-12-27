import { createRoot } from 'react-dom/client';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';
import './style.scss';
import generateCSS from './utils/generateCSS';
import smoothScroll from './utils/smoothScroll';
import TableOfContent from './Components/Frontend/TableOfContent';

// Dashboard > Settings > Load Google Fonts. table-of-content-block.php prints the value.
setGoogleFonts(Boolean(window.tbcnbGoogleFonts));

// On window, so every other script on the page has seen the click before
window.addEventListener('click', smoothScroll);

document.addEventListener('DOMContentLoaded', () => {
	const tableOfContentEls = document.querySelectorAll('.wp-block-table-of-content-block-table-of-content');
	tableOfContentEls.forEach(tableOfContentEl => {
		// Anyone who may write a post can type this markup into it. So its id is escaped before it becomes part of the CSS,
		// custom CSS only comes from render.php, and broken settings don't stop the other blocks of the page.
		try {
			const attributes = JSON.parse(tableOfContentEl.dataset.attributes);

			const id = CSS.escape(tableOfContentEl.id);
			const blockCSS = generateCSS(id, { ...attributes.advanced, css: window[`${tableOfContentEl.id}-css`] }, false);

			createRoot(tableOfContentEl).render(
				<>
					<style dangerouslySetInnerHTML={{ __html: blockCSS }}></style>
					<TableOfContent attributes={attributes} id={id} />
				</>
			);

			tableOfContentEl?.removeAttribute('data-attributes');
		} catch (error) {
			window.reportError?.(error);
		}
	});
});