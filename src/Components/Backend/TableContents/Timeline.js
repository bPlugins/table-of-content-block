import { useState } from "react";
import NoHeading from "../../Common/NoHeading/NoHeading";
import TimelineStyle from "../../Common/Styles/TimelineStyle";
import useHeadingElements from "../../hooks/useHeadingElements";
import DynamicTag from "../Panel/DynamicTag/DynamicTag";
import RenderNestedTimeline from "../../Common/RenderNestedTimeline";
import { headingTree } from "../../../utils/functions";

const Timeline = ({ attributes, setAttributes, id }) => {
  const { title, slideTitle, sticky, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();

  // State, not a ref: the headings are read again once the element is on the page
  const [wrapper, setWrapper] = useState(null);

  const { savedElements } = useHeadingElements(attributes, setAttributes, 'tbcn-timeline-title', wrapper);

  const contentHeadings = isNested ? headingTree(savedElements) : savedElements;

  return (
    <div>
      <TimelineStyle attributes={attributes} id={id} />
      <div ref={setWrapper} className={`tbcn-timeline-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div className="tbcn-timeline-title-container">
          <DynamicTag className="tbcn-timeline-title" style={{ color: slideTitle.titleColor }} tagName={title.tag} value={title.text} />
        </div>
        <>
          {savedElements.length > 0 ? (
            <RenderNestedTimeline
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

export default Timeline;
