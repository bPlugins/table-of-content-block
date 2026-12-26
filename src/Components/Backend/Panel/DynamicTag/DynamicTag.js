// From its own file: the Components index would add every editor control's CSS to the site
import SafeHTML from "../../../../../../bpl-tools/Components/SafeHTML/SafeHTML";

const titleTags = ["h1", "h2", "h3", "h4", "h5", "h6", "div"];
const textTags = ["b", "strong", "i", "em", "u", "s", "del", "ins", "mark", "small", "sub", "sup", "code", "kbd", "abbr", "span", "a", "br"];

// The title is saved with the post, so only a listed tag and simple text formatting are printed
const DynamicTag = ({ tagName, value, ...props }) => (
  <SafeHTML as={titleTags.includes(tagName) ? tagName : "h3"} tags={textTags} html={value} {...props} />
);

export default DynamicTag;
