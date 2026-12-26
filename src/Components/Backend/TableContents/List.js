import { useState } from "react";
import NoHeading from "../../Common/NoHeading/NoHeading";
import ListStyle from "../../Common/Styles/ListStyle";
import DynamicTag from "../Panel/DynamicTag/DynamicTag";
import useHeadingElements from "../../hooks/useHeadingElements";
import RenderNestedListItems from "../../Common/RenderNestedListItems";
import { headingTree } from "../../../utils/functions";

const List = ({ attributes, setAttributes, id }) => {
  const { title, slideTitle, sticky, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();
  // State, not a ref: the headings are read again once the element is on the page
  const [wrapper, setWrapper] = useState(null);

  const { savedElements } = useHeadingElements(attributes, setAttributes, "tbcn-list-title-heading", wrapper);

  const contentHeadings = isNested ? headingTree(savedElements) : savedElements;

  return (
    <div>
      <ListStyle attributes={attributes} id={id} />
      <div ref={setWrapper} className={`tbcn-list-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div className="tbcn-list-title">
          <DynamicTag className="tbcn-list-title-heading" style={{ color: slideTitle.titleColor }} tagName={title.tag} value={title.text} />
        </div>
        <>
          {savedElements.length > 0 ? (
            <RenderNestedListItems
              items={contentHeadings}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
            />
          ) : (
            <NoHeading />
          )}
        </>
      </div>
    </div>
  );
};

export default List;
