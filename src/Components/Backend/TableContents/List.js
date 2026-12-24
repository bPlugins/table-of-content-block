import { useEffect, useState } from "react";
import NoHeading from "../../Common/NoHeading/NoHeading";
import ListStyle from "../../Common/Styles/ListStyle";
import DynamicTag from "../Panel/DynamicTag/DynamicTag";
import useHeadingElements from "../../hooks/useHeadingElements";
import RenderNestedListItems from "../../Common/RenderNestedListItems";
import { headingTree } from "../../../utils/functions";

const List = ({ attributes, setAttributes, id }) => {
  const { title, slideTitle, tagName, sticky, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();
  // State, not a ref: the headings are read again once the element is on the page
  const [wrapper, setWrapper] = useState(null);

  const { savedElements } = useHeadingElements(tagName, title.tag, title.text, ".list-title", "tbcn-list-title-heading", wrapper);

  useEffect(() => {
    if (savedElements) {
      setAttributes({ headings: savedElements });
    }
  }, [savedElements]);

  const contentHeadings = isNested ? headingTree(savedElements) : savedElements;

  return (
    <div>
      <ListStyle attributes={attributes} id={id} />
      <div ref={setWrapper} className={`tbcn-list-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div className="list-title">
          <DynamicTag className="tbcn-list-title-heading" style={{ color: slideTitle.titleColor }} tagName={title.tag} value={title.text} />
        </div>
        <>
          {savedElements.length > 0 ? (
            <RenderNestedListItems
              items={contentHeadings}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
            />
            /* <div className="tbcn-list-items">
              {Array.from(content).map(
                (headingElement, idx) =>
                  headingElement.className !== "tbcn-list-title-heading" && (
                    <>
                      <p className="tbcn-list-item" key={idx}>
                        <a onClick={() => setContentsAttr(idx)} className={`${idx === Number(contentsAttr) ? "item-active" : ""}`} href={`#bppb-heading-anchor-${idx}`}>
                          {headingElement.textContent}
                        </a>
                      </p>
                    </>
                  )
              )}
            </div> */
          ) : (
            <NoHeading />
          )}
        </>
      </div>
    </div>
  );
};

export default List;
