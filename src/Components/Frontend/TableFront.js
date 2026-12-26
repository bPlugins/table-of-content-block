import { useEffect, useRef, useState } from "react";
import { bullets, collapseIcons, expandIcons } from "../../utils/commonOptions";
import DynamicTag from "../Backend/Panel/DynamicTag/DynamicTag";
import NoHeading from "../Common/NoHeading/NoHeading";
import Style from "../Common/Styles/Style";
import useHeading from "../hooks/useHeading";
import RenderNestedList from "../Common/RenderNestedList";
import { headingTree } from "../../utils/functions";

const TableFront = ({ attributes, id }) => {
  const accordionPanel = useRef();
  const [toggle, setToggle] = useState(false);
  const [contentsAttr, setContentsAttr] = useState();
  const [accordionHeight, setAccordionHeight] = useState();
  const { header, title, minimize, markup, sticky, headings, isNested = false, isHighlight } = attributes;

  const { scrollToHeading } = useHeading(attributes, setContentsAttr);
  // The open panel follows its list, which gets taller on a narrower screen or when a font loads. Whatever else is in the
  // panel (a padding from custom CSS, for example) stays part of the height.
  useEffect(() => {
    const panel = accordionPanel.current;
    const list = panel.firstElementChild;
    const rest = panel.scrollHeight - list.offsetHeight;
    const observer = new ResizeObserver(() => setAccordionHeight(list.offsetHeight + rest + "px"));
    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  // With a Max Height the list has its own scrollbar: the highlighted link stays in view
  useEffect(() => {
    const panel = accordionPanel.current;
    const link = panel.querySelector(".item-active");
    if (!isHighlight || !link) return;

    const box = panel.getBoundingClientRect();
    const { top, bottom } = link.getBoundingClientRect();
    panel.scrollTop += Math.min(0, top - box.top) + Math.max(0, bottom - box.bottom);
  }, [contentsAttr]);

  const nestedHeadings = isNested ? headingTree(attributes.headings) : attributes.headings;

  return (
    <>
      <Style attributes={attributes} id={id} />
      <div className={`tbcn-accordion ${sticky.toggle ? "sticky" : ""} ${sticky.horizonAlign} ${sticky.verticalAlign}`}>
        <div onClick={() => setToggle(!toggle)} className="tbcn-accordion-title">
          <DynamicTag className="tbcn-content-table-title" style={{ margin: "0", color: header.txtColor }} tagName={title?.tag} value={title?.text} />
          {minimize.toggle && <>{!toggle ? collapseIcons.find(({ value }) => value === minimize.collapseIcon)?.icon : expandIcons.find(({ value }) => value === minimize.expandIcon)?.icon}</>}
        </div>
        <div
          ref={accordionPanel}
          style={{
            height: toggle ? (minimize.toggle ? "0px" : accordionHeight) : accordionHeight,
          }}
          className="tbcn-panel"
        >


          {headings?.length > 0 ? <>
            <RenderNestedList
              items={nestedHeadings}
              markup={markup}
              bullets={bullets}
              contentsAttr={contentsAttr}
              setContentsAttr={setContentsAttr}
              scrollToHeading={scrollToHeading}
            />
          </> : (
            <NoHeading />
          )}
        </div>
      </div>
    </>
  );
};

export default TableFront;
