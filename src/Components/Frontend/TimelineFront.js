import { useState } from "react";
import DynamicTag from "../Backend/Panel/DynamicTag/DynamicTag";
import NoHeading from "../Common/NoHeading/NoHeading";
import TimelineStyle from "../Common/Styles/TimelineStyle";
import useHeading from "../hooks/useHeading";
import RenderNestedTimeline from "../Common/RenderNestedTimeline";
import { headingTree } from "../../utils/functions";

const TimelineFront = ({ attributes, id }) => {
  const { title, slideTitle, sticky, headings, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();
  const { scrollToHeading } = useHeading(attributes, setContentsAttr);

  const nestedHeadings = isNested ? headingTree(headings) : headings;

  return (
    <>
      <TimelineStyle attributes={attributes} id={id} />
      <div className={`tbcn-timeline-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}  `}>
        <div className="tbcn-timeline-title-container">
          <DynamicTag className="tbcn-timeline-title" style={{ color: slideTitle.titleColor }} tagName={title.tag} value={title.text} />
        </div>
        <>
          {headings?.length > 0 ? (
            <RenderNestedTimeline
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

export default TimelineFront;
