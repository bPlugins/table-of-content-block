// Recursive Timeline renderer (mirrors RenderNestedList for the "timeline" theme).
// Renders a nested tree when items carry `children` (via headingTree), and a flat
// list otherwise. Keeps the existing `.tbcn-timeline-list-items` / `.tbcn-timeline-list`
// classes so the current TimelineStyle keeps applying.
const RenderNestedTimeline = ({ items, contentsAttr, setContentsAttr = () => null, prefix = "", scrollToHeading = () => { }, className = '' }) => {
    if (!items || items.length === 0) return null;

    return (
        <ul className={`tbcn-timeline-list-items ${className}`}>
            {items.map((item, idx) => {
                return item.className !== "tbcn-timeline-title" && (
                    <li key={item.id + item.contents + prefix} className="tbcn-timeline-list">
                        <a
                            className={`tbcn-timeline-content-anchor ${item.id === contentsAttr ? "item-active" : ""}`}
                            href={`#${item.id}`}
                            onClick={() => {
                                setContentsAttr(item.id)
                                scrollToHeading(item.contents, item.tag)
                            }}
                        >
                            {item.contents}
                        </a>
                        {item.children && item.children.length > 0 && (
                            <RenderNestedTimeline
                                items={item.children}
                                contentsAttr={contentsAttr}
                                setContentsAttr={setContentsAttr}
                                className='tbcn-timeline-nested-list'
                                prefix={`${prefix}${idx}`}
                                scrollToHeading={scrollToHeading}
                            />
                        )}
                    </li>
                )
            })}
        </ul>
    );
};

export default RenderNestedTimeline;
