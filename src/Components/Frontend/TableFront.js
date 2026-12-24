import { useEffect, useRef, useState } from "react";
import { bullets, collapseIcons, expandIcons } from "../../utils/commonOptions";
import DynamicTag from "../Backend/Panel/DynamicTag/DynamicTag";
import NoHeading from "../Common/NoHeading/NoHeading";
import Style from "../Common/Styles/Style";
import useHeading from "../hooks/useHeading";
import RenderNestedList from "../Common/RenderNestedList";
import { headingTree } from "../../utils/functions";

const TableFront = ({ attributes, id }) => {
  const accordion = useRef();
  const titleRef = useRef();
  const accordionPanel = useRef();
  const [toggle, setToggle] = useState(false);
  const [contentsAttr, setContentsAttr] = useState();
  const [accordionHeight, setAccordionHeight] = useState();
  const { header, title, tagName, minimize, markup, sticky, headings, isNested = false } = attributes;

  const { scrollToHeading } = useHeading(tagName, headings);
  // useHeading(tagName, headings)
  // The open panel follows its content, which gets taller on a narrower screen or when a font loads
  useEffect(() => {
    const content = accordionPanel.current.firstElementChild;
    const observer = new ResizeObserver(() => setAccordionHeight(content.offsetHeight + "px"));
    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  const nestedHeadings = isNested ? headingTree(attributes.headings) : attributes.headings;

  // const handleOnClick = (idx, el) => {
  //   // setContentsAttr(idx);
  //   scrollToHeading(el.contents, el.tag);
  // };

  return (
    <>
      <Style toggle={toggle} attributes={attributes} id={id} />
      <div ref={accordion} className={`tbcn-accordion ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div ref={titleRef} onClick={() => setToggle(!toggle)} className="tbcn-accordion-title">
          <DynamicTag className="tbcn-content-table-title" style={{ margin: "0", color: header.txtColor }} tagName={title?.tag} value={title?.text} />
          {/* {minimize.toggle && <>{!toggle ? <i style={{ color: header.iconColor }} className={minimize.collapseIcon}></i> : <i style={{ color: header.iconColor }} className={minimize.expandIcon}></i>}</>} */}
          {minimize.toggle && <>{!toggle ? collapseIcons.map(({ value: val, icon }) => val === minimize.collapseIcon && icon) : expandIcons.map(({ value: val, icon }) => val === minimize.expandIcon && icon)}</>}
        </div>
        <div
          ref={accordionPanel}
          style={{
            height: toggle ? (minimize.toggle ? "0px" : accordionHeight) : accordionHeight,
          }}
          className="tbcn-panel"
        >
          <div style={{ display: "flow-root" }}>


          {headings?.length > 0 ? <>
            <RenderNestedList
              items={nestedHeadings}
              markup={markup}
              bullets={bullets}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
              scrollToHeading={scrollToHeading}
            />
            {/* <ol className="tbcn-panel-table-container-order-list">
              {headings.map(
                (headingElement, idx) =>
                  headingElement.contents.length > 0 && (
                    <>
                      <li className="tbcn-panel-table-list-items" onClick={() => handleOnClick(idx, headingElement)} key={idx}>
                        {markup.view !== "decimal" && (
                          <span>
                            {bullets.map(({ value: val, icon }) => val === markup.icon && icon)}
                          </span>
                        )}
                        <a className={`tbcn-table-content-anchor-list ${idx === contentsAttr ? "item-active" : ""}`} href={`#${headingElement.id}`}>
                          {headingElement.contents}
                        </a>
                      </li>
                    </>
                  )
              )}
            </ol> */}
          </> : (
            <NoHeading />
          )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TableFront;
