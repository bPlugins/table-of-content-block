import { useState } from "react";

import DynamicTag from "../Backend/Panel/DynamicTag/DynamicTag";
import NoHeading from "../Common/NoHeading/NoHeading";
import ListStyle from "../Common/Styles/ListStyle";
import useHeading from "../hooks/useHeading";
import RenderNestedListItems from "../Common/RenderNestedListItems";
import { headingTree } from "../../utils/functions";

const ListFront = ({ attributes, id }) => {
  const { title, slideTitle, sticky, headings, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();
  const { scrollToHeading } = useHeading(attributes, setContentsAttr);

  const nestedHeadings = isNested ? headingTree(headings) : headings;

  return (
    <>
      <ListStyle attributes={attributes} id={id} />
      <div className={`tbcn-list-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div className="tbcn-list-title">
          <DynamicTag className="tbcn-list-title-heading" style={{ color: slideTitle.titleColor }} tagName={title.tag} value={title.text} />
        </div>
        <>
          {headings?.length > 0 ? (
            <RenderNestedListItems
              items={nestedHeadings}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
              scrollToHeading={scrollToHeading}
            />
          ) : (
            <NoHeading />
          )}
        </>
      </div>
    </>
  );
};

export default ListFront;
