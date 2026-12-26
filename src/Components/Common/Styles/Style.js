import { isValidCSS } from "../../../../../bpl-tools/utils/getCSS";
import { cleanCSSValues } from "../../../utils/functions";

const Style = ({ attributes, id }) => {
  const { header, boxList, markup, sticky} = cleanCSSValues(attributes);
  const blockWrapper = `#${id}`;
  const accordion = `${blockWrapper} .tbcn-accordion`;
  const titleWrapper = `${accordion} .tbcn-accordion-title`;
  const panelWrapper = `${accordion} .tbcn-panel`;
  const panelLists = `${panelWrapper} .tbcn-panel-table-container-order-list`;
  const panelItem = `${panelLists} :where(.tbcn-panel-table-list-items)`;
  const listItemWrapperSl = `${panelItem} .bblocks-tbcn-list-item-content`;

  // Up to 1.0.10 the marker settings did nothing for numbers, and the size of bullets was the same on every screen. Blocks made
  // with those versions keep that look until one of the marker settings is changed (isStyled).
  const markerCSS = (device) => markup.isStyled ? `
        ${listItemWrapperSl}>span{
          color:${markup.color};
          font-size:${markup.markupSize[device]};
        }
        ${listItemWrapperSl}>span>svg{
          height:${markup.markupSize[device]} !important;
        }` : "";

  const listSl = `${blockWrapper} :where(a.tbcn-table-content-anchor-list)`;
  return (
    <>
      <style>
        {`
        ${listSl}:hover{
          color:${boxList.hTxtColor} !important; 
          text-decoration:${boxList.hTxtDecoration ? "underline" : "none"} !important;
        }
        ${listSl}{
          color:${boxList.nTxtColor} !important;
          text-decoration:${boxList.nTxtDecoration ? "underline" : "none"};

        }
        ${accordion}.sticky {
        ${isValidCSS("width", sticky.width.desktop)}
          z-index: ${sticky.zIndex.desktop} !important;
          position:fixed;
        }
        ${["left", "right"]
          .map(
            (val) => `${accordion}.sticky.${val}{
            ${val}:${sticky[val].desktop};
          }`
          )
          .join("")}

      ${["top", "bottom"]
        .map(
          (val) => `${accordion}.sticky.${val}{
        ${val}:${sticky[val]?.desktop}
        }`
        )
        .join("")}
        ${sticky.verticalAlign === "center" ? `${accordion}.sticky.center{top:50%;  transform: translateY(-50%)}` : ""}
      ${
        markup.view === "decimal"
          ? `
          
        ${panelLists}{
          margin:0px;
        }
        ${panelItem}::marker{
          color:${markup.color};
          font-size:${markup.markupSize.desktop};
        }
        `
          : `
        ${panelLists}{
          list-style-type:none;
        }
        ${panelLists}>li{
          display:flex;
          align-items:center;
          gap:5px;
        }
        ${listItemWrapperSl}>span>svg{
          color:${markup.color};
          fill:${markup.color};
          height:${markup.markupSize.desktop} !important;
        }
        `
      }
      ${markerCSS("desktop")}
      ${titleWrapper}{
        background:${header.bgColor};
        border-bottom: ${header.separatorWidth}px solid ${header.separatorColor};
        margin-bottom:-2px;
      }
      ${titleWrapper}>svg{
        fill:${header.iconColor}
      }
      ${accordion}>.panel{
        ${boxList.maxHeight.desktop > 0 ? "max-height:" + boxList.maxHeight.desktop + "px;" : ""}
        ${boxList.maxHeight.desktop > 0 ? "overflow-y:auto;" : ""}
        
        
      }
      ${listSl}.item-active{
        color:${boxList.hTxtColor} !important;
      }
      ${panelItem}{
        padding-top:${boxList.padding.desktop?.top};
        padding-bottom:${boxList.padding.desktop?.bottom};
        padding-right:${boxList.padding.desktop?.right};
      }
      ${panelLists}{
        padding-left:${boxList.padding.desktop?.left};
      }
      @media screen and (min-width: 1024px) {
        ${accordion}.sticky {
          z-index: ${sticky.zIndex.desktop} !important;
          position:${sticky?.device.includes("Desktop") ? "fixed" : "initial"};
        }
        ${["left", "right"]
          .map(
            (val) => `${accordion}.sticky.${val}{
            ${val}:${sticky[val].desktop};
          }`
          )
          .join("")}
        ${["top", "bottom"]
          .map(
            (val) => `${accordion}.sticky.${val}{
        ${val}:${sticky[val].desktop}
        }`
          )
          .join("")}
        ${sticky.verticalAlign === "center" ? `${accordion}.sticky.center{top:50%;  transform: translateY(-50%)}` : ""}
        ${panelWrapper}{
          ${boxList.maxHeight.desktop > 0 ? "max-height:" + boxList.maxHeight.desktop + "px;" : ""}
          ${boxList.maxHeight.desktop > 0 ? "overflow-y:auto;" : ""}
      }
      ${panelItem}{
        padding-top:${boxList.padding.desktop?.top};
        padding-bottom:${boxList.padding.desktop?.bottom};
        padding-right:${boxList.padding.desktop?.right};
      }
      ${panelLists}{
        padding-left:${boxList.padding.desktop?.left};
      }
      ${
        markup.view === "decimal"
          ? `
          
        ${panelLists}{
          list-style-type:decimal;
          margin:0px;
        }
        ${panelItem}::marker{
          color:${markup.color};
          font-size:${markup.markupSize.desktop};
        }
        `
          : `
        ${panelLists}{
          list-style-type:none;
        }
        ${panelLists}>li{
          display:flex;
          align-items:center;
          gap:5px;
        }
        ${panelItem}>span>svg{
          color:${markup.color};
          fill:${markup.color};
          height:${markup.markupSize.desktop} !important;
        }
        `
      }
      }
      @media only screen and (min-width:641px) and (max-width: 1024px){
        ${accordion}.sticky {
        ${isValidCSS("width", sticky.width.tablet)}
          z-index: ${sticky.zIndex.tablet} !important;
          position:${sticky.device.includes("Tablet") ? "fixed" : "initial"};
        }
      ${["left", "right"]
        .map(
          (val) => `${accordion}.sticky.${val}{
          ${val}:${sticky[val].tablet};
        }`
        )
        .join("")}
        ${["top", "bottom"]
          .map(
            (val) => `${accordion}.sticky.${val}{
        ${val}:${sticky[val].tablet}
        }`
          )
          .join("")}
        ${sticky.verticalAlign === "center" ? `${accordion}.sticky.center{top:50%;  transform: translateY(-50%)}` : ""}
        ${markerCSS("tablet")}
        ${panelWrapper}{
          ${boxList.maxHeight.tablet > 0 ? "max-height:" + boxList.maxHeight.tablet + "px;" : ""}
          ${boxList.maxHeight.tablet > 0 ? "overflow-y:auto;" : ""}
        }
      ${panelItem}{
        padding-top:${boxList.padding.tablet?.top};
        padding-bottom:${boxList.padding.tablet?.bottom};
        padding-right:${boxList.padding.tablet?.right};
      }
      ${panelLists}{
        padding-left:${boxList.padding.tablet?.left};
      }
      ${
        markup.view === "decimal"
          ? `
          
        ${panelLists}{
          list-style-type:decimal;
          margin:0px;
        }
        ${panelItem}::marker{
          color:${markup.color};
          fill:${markup.color};
          font-size:${markup.markupSize.tablet};
        }
        `
          : `
        ${panelLists}{
          list-style-type:none;
        }
        ${panelLists}>li{
          display:flex;
          align-items:center;
          gap:5px;
        }
        ${panelItem}>span>svg{
          color:${markup.color};
          fill:${markup.color};
          height:${markup.markupSize.tablet} !important;
        }
        `
      }

      }
      @media only screen and (max-width: 640px) {
        ${accordion}.sticky {
        ${isValidCSS("width", sticky.width.mobile)}
          z-index: ${sticky.zIndex.mobile} !important;
          position:${sticky.device.includes("Mobile") ? "fixed" : "initial"};
        }
        ${["left", "right"]
          .map(
            (val) => `${accordion}.sticky.${val}{
          ${val}:${sticky[val].mobile};
        }`
          )
          .join("")}
        ${["top", "bottom"]
          .map(
            (val) => `${accordion}.sticky.${val}{
          ${val}:${sticky[val].mobile}
          }`
          )
          .join("")}
          ${sticky.verticalAlign === "center" ? `${accordion}.sticky.center{top:50%;  transform: translateY(-50%)}` : ""}
        ${markerCSS("mobile")}
        ${panelWrapper}{
          ${boxList.maxHeight.mobile > 0 ? "max-height:" + boxList.maxHeight.mobile + "px;" : ""}
          ${boxList.maxHeight.mobile > 0 ? "overflow-y:auto;" : ""}
        }
      ${panelItem}{
        padding-top:${boxList.padding.mobile?.top};
        padding-bottom:${boxList.padding.mobile?.bottom};
        padding-right:${boxList.padding.mobile?.right};
      }
      ${panelLists}{
        padding-left:${boxList.padding.mobile?.left};
      }
      ${
        markup.view === "decimal"
          ? `
        ${panelLists}{
          list-style-type:decimal;
          margin:0px;
        }
        ${panelItem}::marker{
          color:${markup.color};
          font-size:${markup.markupSize.mobile};
        }
        `
          : `
        ${panelLists}{
          list-style-type:none;
        }
        ${panelLists}>li{
          display:flex;
          align-items:center;
          gap:5px;
        }
        ${panelItem}>span>svg{
          color:${markup.color};
          fill:${markup.color};
          height:${markup.markupSize.mobile} !important;
        }
        `
      }
      }
      `}
      </style>
    </>
  );
};

export default Style;
