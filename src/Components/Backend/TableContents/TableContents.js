import { useEffect, useRef, useState } from "react";
import NoHeading from "../../Common/NoHeading/NoHeading";
import Style from "../../Common/Styles/Style";
import DynamicTag from "../Panel/DynamicTag/DynamicTag";
import useHeadingElements from "../../hooks/useHeadingElements";
import { bullets, collapseIcons, expandIcons } from "../../../utils/commonOptions";
import RenderNestedList from "../../Common/RenderNestedList";
import { headingTree } from "../../../utils/functions";
const TableContents = ({ attributes, setAttributes, id }) => {
  // State, not a ref: the headings are read again once the element is on the page
  const [wrapper, setWrapper] = useState(null);
  const titleRef = useRef();
  const accordionPanel = useRef();
  const [toggle, setToggle] = useState(true);
  const [contentsAttr, setContentsAttr] = useState();
  const { boxList, header, title, tagName, minimize, markup, sticky, isNested = false } = attributes;

  const { savedElements } = useHeadingElements(attributes, setAttributes, 'tbcn-content-table-title', wrapper);

  useEffect(() => {
    const panel = accordionPanel.current;
    const handleClick = () => {
      const isPanelOpen = panel.style.height !== "0px";
      const newHeight = isPanelOpen ? "0px" : `${panel.scrollHeight}px`;

      panel.style.height = newHeight;
      setToggle(!isPanelOpen);
    };

    if (minimize.toggle) {
      titleRef.current.addEventListener("click", handleClick);
    }


    // Cleanup listener on unmount
    return () => titleRef.current?.removeEventListener("click", handleClick);
  }, [JSON.stringify(boxList), boxList.maxHeight, title.tag, tagName, markup.view, minimize.toggle]);


  const contentHeadings = isNested ? headingTree(savedElements) : savedElements


  return (
    <div>
      <Style attributes={attributes} id={id} />
      <div ref={setWrapper} className={`tbcn-accordion ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}  `}>
        <div ref={titleRef} className="tbcn-accordion-title">
          <DynamicTag className="tbcn-content-table-title" style={{ margin: "0", color: header.txtColor }} tagName={title?.tag} value={title?.text} />
          {minimize.toggle && <>{toggle ? collapseIcons.find(({ value }) => value === minimize.collapseIcon)?.icon : expandIcons.find(({ value }) => value === minimize.expandIcon)?.icon}</>}
        </div>
        <div ref={accordionPanel} className="tbcn-panel" >
          {savedElements.length > 0 ? <>
            <RenderNestedList
              items={contentHeadings}
              markup={markup}
              bullets={bullets}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
            />

          </>
            : (
              <NoHeading />
            )}
        </div>
      </div>
    </div>
  );
};

export default TableContents;
