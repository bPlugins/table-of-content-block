import { useState } from "react";
import DynamicTag from "../Backend/Panel/DynamicTag/DynamicTag";
import NoHeading from "../Common/NoHeading/NoHeading";
import TimelineStyle from "../Common/Styles/TimelineStyle";
import useHeading from "../hooks/useHeading";
import RenderNestedTimeline from "../Common/RenderNestedTimeline";
import { headingTree } from "../../utils/functions";

const TimelineFront = ({ attributes, id }) => {
  const { title, slideTitle, tagName, sticky, headings, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();
  const [rendered, setRendered] = useState(false);
  const { scrollToHeading } = useHeading(tagName, headings);

  const nestedHeadings = isNested ? headingTree(headings) : headings;

  return (
    <>
      <TimelineStyle attributes={attributes} id={id} />
      <div onClick={() => setRendered(!rendered)} className={`tbcn-timeline-container ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}  `}>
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
            /* <ul className="tbcn-timeline-list-items">
              {Array.from(headings).map((headingElement, idx) => (
                <>
                  <li className="tbcn-timeline-list" key={idx}>
                    <a onClick={() => setContentsAttr(idx)} className={`${idx === Number(contentsAttr) ? "item-active" : ""}`} href={`#${headingElement.id}`}>
                      {headingElement.contents}
                    </a>
                  </li>
                </>
              ))}
            </ul> */
          ) : (
            <NoHeading />
          )}
        </>
      </div>
    </>
  );
};

export default TimelineFront;
