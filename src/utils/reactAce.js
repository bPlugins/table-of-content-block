// The Custom CSS editor (React Ace, in bpl-tools) imports two packages that this plugin doesn't ship. webpack.config.js puts
// this file in their place.

// prop-types is archived. React Ace only describes its props with it, and nothing reads that description here.
const type = () => null;
type.isRequired = type;

export default {
	array: type, bool: type, func: type, number: type, object: type, string: type,
	oneOfType: () => type
};

// fast-equals: React Ace compares plain lists and option objects with it
export const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
