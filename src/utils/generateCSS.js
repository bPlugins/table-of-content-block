import bplGenerateCSS from '../../../bpl-tools/Advanced/generateCSS';
import { isExist, sanitizeURL } from '../../../bpl-tools/utils/common';
import { mobileBreakpoint, tabBreakpoint } from '../../../bpl-tools/utils/data';
import { cleanCSSValues, hiddenOn } from './functions';

// Transform and Mask were settings of the Advanced panel up to version 1.0.10. A block saved with them keeps its look: this
// prints the CSS that those versions printed for it, from cleaned values. It is empty for every other block.

const maskShapes = {
	circle: '<svg xmlns="http://www.w3.org/2000/svg" width="89" height="89" viewBox="0 0 89 89"><circle cx="44.5" cy="44.5" r="44.5"/></svg>',
	flower: '<svg xmlns="http://www.w3.org/2000/svg" width="89" height="89" viewBox="0 0 89 89"><path d="M76.1332,44.4752l6.3289-6.3285A22.3486,22.3486,0,0,0,50.85,6.5474L44.532,12.8651,38.16,6.5474a22.3524,22.3524,0,1,0-31.612,31.61l6.3181,6.3177L6.5478,50.847a22.3524,22.3524,0,0,0,31.612,31.61l6.3181-6.3177L50.85,82.3922a22.3486,22.3486,0,0,0,31.612-31.5993Z"/></svg>',
	sketch: '<svg xmlns="http://www.w3.org/2000/svg" width="91.1143" height="88.9999" viewBox="0 0 91.1143 88.9999"><path d="M82.1749,37.5266l1.6119-1.6119c.9486-.9487-6.37-5.9309-7.0492-6.3782a45.1516,45.1516,0,0,0-5.7766-3.3241c-.2468-.1157-.6016-.3008-.9872-.4782q1.7816-1.8972,3.5863-3.7713c.9486-.98-6.3628-5.9232-7.0492-6.3705A44.1579,44.1579,0,0,0,60.75,12.2606l-.293-.1465,1.3959-1.5425c.9409-1.0489-6.3319-5.9-7.0492-6.37A44.212,44.212,0,0,0,49.0422.8616c-.54-.2467-2.3137-1.2648-2.8458-.6864Q32.7381,15.1682,18.1154,29.066c-7.8436,7.45-16.5663,15.5791-18.1088,26.87-.1157.8253,1.3265,1.9744,1.743,2.3138a40.799,40.799,0,0,0,5.3139,4.0567,44.2174,44.2174,0,0,0,5.7611,3.34c.64.2931,2.175,1.2031,2.8459.6864l2.0747-1.5579c1.45,1.8587,5.9694,4.72,6.6712,5.175l1.4885.9564C24.401,72.7647,22.92,74.6311,21.47,76.5283c-.91,1.1878,6.2625,5.8615,7.0492,6.37a44.1633,44.1633,0,0,0,5.7611,3.3318c.6016.2776,2.2289,1.234,2.8459.6941l9.255-8.098c.8252,2.5682,14.5687,11.63,15.6716,9.9721L91.06,45.3624C91.692,44.4138,86.7252,40.3262,82.1749,37.5266Z"/></svg>',
	triangle: '<svg xmlns="http://www.w3.org/2000/svg" width="103" height="89" viewBox="0 0 103 89"><polygon points="77.255 44.505 51.5 0 25.755 44.505 0 89 51.5 89 103 89 77.255 44.505"/></svg>',
	blob: '<svg xmlns="http://www.w3.org/2000/svg" width="121.0002" height="89" viewBox="0 0 121.0002 89"><path d="M100.016,7.3972C90.2452,1.22,73.3084-3.6663,64.4255,3.7126,56.9836,9.89,62.0469,18.9174,55.01,25.3032c-10.6,9.6134-28.1589-5.4423-41.8584,2.6318C.6757,35.2543-4.2791,59.1489,4.2781,73.7975c13.1369,22.524,53.13,13.8541,61.1936,12.1061,4.5007-.9931,53.4953-12.265,55.4693-42.7043C121.898,28.2528,111.1,14.4185,100.016,7.3972Z"/></svg>',
	hexagon: '<svg xmlns="http://www.w3.org/2000/svg" width="103" height="89" viewBox="0 0 103 89"><path d="M77.2114,0H25.7523L0,44.5045,25.7523,89H77.2114L103,44.5045ZM61.7691,62.261H41.2218L30.9391,44.5045,41.2218,26.739H61.7691L72.0519,44.5045Z"/></svg>'
};

const transformCSS = (state, device) => {
	const { skew, scale, rotate, offset, flipX, flipY } = state || {};
	const fn = (name, value, unit = '') => isExist(value) ? `${name}(${value}${unit})` : '';

	const value = [
		fn('skewX', skew?.[device]?.x, 'deg'),
		fn('skewY', skew?.[device]?.y, 'deg'),
		...(scale?.isProportion ? [fn('scale', scale?.[device]?.scale)] : [fn('scaleX', scale?.[device]?.x), fn('scaleY', scale?.[device]?.y)]),
		fn('rotateZ', rotate?.[device]?.z, 'deg'),
		...(rotate?.threeDRotate ? [fn('rotateX', rotate?.[device]?.x, 'deg'), fn('rotateY', rotate?.[device]?.y, 'deg')] : []),
		fn('translateX', offset?.[device]?.x),
		fn('translateY', offset?.[device]?.y),
		flipX ? 'scaleX(-1)' : '',
		flipY ? 'scaleY(-1)' : ''
	].filter(Boolean).join(' ');

	return value && `transform: ${value};`;
};

const maskCSS = (mask) => {
	const { isMask = false, shape, size, position, repeat = 'no-repeat' } = mask || {};
	const type = shape?.type || 'circle';
	const url = 'custom' === type ?
		sanitizeURL(shape?.url, ['http:', 'https:'])?.replace(/['"()\\\s]/g, c => `%${c.charCodeAt(0).toString(16)}`) :
		maskShapes[type] && `data:image/svg+xml,${encodeURIComponent(maskShapes[type]).replace(/'/g, '%27')}`;

	if (!isMask || !url) return '';

	const sizeType = size?.type || 'contain';

	return `
		-webkit-mask-image: url('${url}');
		-webkit-mask-size: ${'custom' === sizeType ? size?.scale : sizeType};
		${'custom' === position?.type ? `-webkit-mask-position-x: ${position?.x}; -webkit-mask-position-y: ${position?.y};` : `-webkit-mask-position: ${position?.type || 'center center'};`}
		${'cover' !== sizeType ? `-webkit-mask-repeat: ${repeat};` : ''}
	`;
};

export const transformMaskCSS = (selector, advanced) => {
	const { transform, mask, background, borderShadow } = cleanCSSValues(advanced) || {};

	const transforms = [['normal', selector], ['hover', `${selector}:hover`]].map(([state, sl]) => {
		const [desktop, tablet, mobile] = ['desktop', 'tablet', 'mobile'].map(device => transformCSS(transform?.[state], device));

		return `
			${desktop && `${sl}{ ${desktop} }`}
			${tablet && `${tabBreakpoint}{ ${sl}{ ${tablet} } }`}
			${mobile && `${mobileBreakpoint}{ ${sl}{ ${mobile} } }`}
		`;
	}).join('').trim();

	const borderTime = borderShadow?.transition ?? 0.4;
	const masks = maskCSS(mask);

	return `
		${transforms && `${selector}{ transition: background ${background?.transition ?? 0.4}s, border ${borderTime}s, border-radius ${borderTime}s, box-shadow ${borderTime}s, transform ${transform?.transition ?? 200}ms ease-in-out; }`}
		${transforms}
		${masks && `${selector}{ ${masks} }`}
	`.trim();
};

// The Advanced CSS of bpl-tools from cleaned values, with the saved Transform and Mask in front of the custom CSS
const generateCSS = (id, { css, ...advanced } = {}, isBackend = false) => {
	const selector = isBackend ? `#${id}>div>div:first-child` : `#${id}>div`;
	const values = cleanCSSValues(advanced);

	return bplGenerateCSS(id, {
		...values,
		responsive: hiddenOn(values.responsive),
		// Strings only: view.js reads the custom CSS from window, where an element with that id would also be found
		css: `${transformMaskCSS(selector, values)} ${'string' === typeof css ? css : ''}`
	}, isBackend);
};
export default generateCSS;
