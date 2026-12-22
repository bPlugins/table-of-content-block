import { Fragment } from 'react';

const RenderNestedList = ({ items, markup, bullets, contentsAttr, setContentsAttr = () => null, className = '', prefix = "", scrollToHeading = () => { } }) => {
    if (!items || items.length === 0) return null;

    return (
        <ol style={{listStyle:"none"}} className={`tbcn-panel-table-container-order-list ${className}`}>
            {items.map((item, idx) => {
                const currentNumber = prefix ? `${prefix}.${idx + 1}` : `${idx + 1}`;
                return item.className !== "tbcn-content-table-title" && <li key={item.id + item.contents + prefix} className="tbcn-panel-table-list-items">
                    <div className="bblocks-tbcn-list-item-content">
                        {markup.view === "decimal" ? <span className="tbcn-decimal-number">{currentNumber}.</span> : (
                            <span>
                                {bullets.map(({ value: val, icon }, bIdx) => val === markup.icon && <Fragment key={`bullet-${bIdx}`}>{icon}</ Fragment>)}
                            </span>
                        )}
                        <a
                            className={`tbcn-table-content-anchor-list ${item.id === contentsAttr ? "item-active" : ""}`}
                            href={`#${item.id}`}
                            onClick={() => {
                                setContentsAttr(item.id)
                                scrollToHeading(item.contents, item.tag)
                            }}
                        >
                            {item.contents}
                        </a>
                    </div>
                    {item.children && item.children.length > 0 && (
                        <RenderNestedList
                            items={item.children}
                            markup={markup}
                            bullets={bullets}
                            contentsAttr={contentsAttr}
                            setContentsAttr={setContentsAttr}
                            className='bblocks-tbcn-nested-list'
                            prefix={currentNumber}
                            scrollToHeading={scrollToHeading}
                        />
                    )}
                </li>
            })}
        </ol>
    );
};

export default RenderNestedList;