/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import NoHeading from "../../Common/NoHeading/NoHeading";
import TimelineStyle from "../../Common/Styles/TimelineStyle";
import useHeadingElements from "../../hooks/useHeadingElements";
import DynamicTag from "../Panel/DynamicTag/DynamicTag";
import RenderNestedTimeline from "../../Common/RenderNestedTimeline";
import { headingTree } from "../../../utils/functions";

const Timeline = ({ attributes, setAttributes, id }) => {
  const { title, slideTitle, tagName, sticky, headings, isNested = false } = attributes;
  const [contentsAttr, setContentsAttr] = useState();

  // State, not a ref: the headings are read again once the element is on the page
  const [wrapper, setWrapper] = useState(null);

  const { savedElements } = useHeadingElements(tagName, title.tag, title.text, ".tbcn-timeline-title-container", 'tbcn-timeline-title', wrapper);

  useEffect(() => {
    if (savedElements) {
      setAttributes({ headings: savedElements });
    }
  }, [savedElements]);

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
            /* <ul className="tbcn-timeline-list-items">
              {Array.from(content).map(
                (headingElement, idx) =>
                  headingElement.className !== "tbcn-timeline-title" && (
                    <>
                      <li className="tbcn-timeline-list" key={idx}>
                        <a onClick={() => setContentsAttr(idx)} className={`${idx === Number(contentsAttr) ? "item-active" : ""}`} href={`#bppb-heading-anchor-${idx}`}>
                          {headingElement.textContent}
                        </a>
                      </li>
                    </>
                  )
              )}
            </ul> */
          ) : (
            <NoHeading />
          )}
        </>
      </div>
    </div>
  );
};

export default Timeline;
