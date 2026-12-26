import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

export const headingTree = (headings) => {
  const root = [];
  const stack = [{ level: 0, children: root }];

  headings.forEach((heading) => {
    const level = parseInt(heading.tag.replace('H', ''), 10);

    const node = { ...heading, children: [] };
    while (stack.length > 1 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }
    stack[stack.length - 1].children.push(node);
    stack.push({ level, children: node.children });
  });

  return root;
};

// Cleans every text value before it is printed in a <style> tag, so a saved value can't close its rule and restyle the
// page. Objects, numbers and switches are kept; URLs are cleaned where they are printed. Empty (null) values are left
// out, so the defaults apply. A value with nothing to clean is returned itself, not as a copy.
export const cleanCSSValues = (value, key = '') => {
	if (Array.isArray(value)) {
		const items = value.map(item => cleanCSSValues(item));

		return items.every((item, i) => item === value[i]) ? value : items;
	}

	if (value && 'object' === typeof value) {
		const entries = Object.entries(value);
		const cleaned = entries.filter(([, v]) => null !== v).map(([k, v]) => [k, cleanCSSValues(v, k)]);

		return cleaned.length === entries.length && cleaned.every(([k, v]) => v === value[k]) ? value : Object.fromEntries(cleaned);
	}

	return 'string' === typeof value && 'url' !== key ? sanitizeCSSValue(value) : value;
};

// The screens the block is hidden on. Up to version 1.0.10 "Hide on Tablet" also hid it on phones: a block saved that way has
// no value for phones and stays hidden there, until "Hide on Mobile" is switched off.
export const hiddenOn = ({ desktop = false, tablet = false, mobile = tablet } = {}) => ({ desktop, tablet, mobile });
