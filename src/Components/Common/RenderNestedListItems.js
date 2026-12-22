import { Fragment } from 'react';

const RenderNestedListItems = ({ items, contentsAttr, setContentsAttr = () => null, prefix = "", scrollToHeading = () => { }, className = '' }) => {
    if (!items || items.length === 0) return null;
    return (
        <div className={`tbcn-list-items ${className}`}>
            {items.map((item, idx) => {
                return item.className !== "tbcn-list-title-heading" && (
                    <Fragment key={item.id + item.contents + prefix}>
                        <p className="tbcn-list-item">
                            <a
                                className={`${item.id === contentsAttr ? "item-active" : ""}`}
                                href={`#${item.id}`}
                                onClick={() => {
                                    setContentsAttr(item.id)
                                    scrollToHeading(item.contents, item.tag)
                                }}
                            >
                                {item.contents}
                            </a>
                        </p>
                        {item.children && item.children.length > 0 && (
                            <RenderNestedListItems
                                items={item.children}
                                contentsAttr={contentsAttr}
                                setContentsAttr={setContentsAttr}
                                className='tbcn-list-nested-list'
                                prefix={`${prefix}${idx}`}
                                scrollToHeading={scrollToHeading}
                            />
                        )}
                    </Fragment>
                )
            })}
        </div>
    );
};

export default RenderNestedListItems;
